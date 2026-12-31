import "server-only";
import { and, eq, isNotNull, lt, or } from "drizzle-orm";
import type Stripe from "stripe";
import { DAYS_TO_FIX_PAYMENT } from "@/lib/site";
import { updateAccount, type Account } from "./accounts";
import { accounts, getDb } from "./db";
import { notify } from "./emails/send";
import * as mail from "./emails/templates";
import { payments, periodEnd, stripe } from "./payments";
import { DAY, fromNow, toLocal } from "./time";

/** What can happen to a plan. The provider's notices, the local stand-in and the daily check all end up here. */
export type BillingEvent =
  | { type: "running"; customerId: string; subscriptionId: string; renewsAt: Date; endsAt: Date | null; card: string | null }
  | { type: "paid"; amount: number; currency: string; number: string; url: string; from: Date; to: Date; card: string | null }
  | { type: "failed"; retryAt: Date | null }
  | { type: "ended" };

export async function applyBilling(account: Account, event: BillingEvent) {
  const local = (d: Date) => toLocal(d, account.timeZone);
  const tell = (content: Parameters<typeof notify>[0]) => notify(content, { to: account.email });
  switch (event.type) {
    case "running": {
      const { customerId, subscriptionId, renewsAt, endsAt } = event;
      await updateAccount(account.id, { plan: "paid", customerId, subscriptionId, renewsAt, endsAt, card: event.card ?? account.card, endedAt: null });
      if (endsAt && !account.endsAt) await tell(mail.planCancelled(local(endsAt)));
      return;
    }
    case "paid":
      await updateAccount(account.id, { payBy: null, payRetryAt: null });
      await tell(mail.receipt({ ...event, from: local(event.from), to: local(event.to) }, account.businessName ?? account.email));
      return;
    case "failed": {
      const payBy = account.payBy ?? fromNow(DAYS_TO_FIX_PAYMENT * DAY);
      await updateAccount(account.id, { payBy, payRetryAt: event.retryAt });
      if (!account.payBy) await tell(mail.paymentFailed(local(payBy), event.retryAt && local(event.retryAt)));
      return;
    }
    case "ended": {
      if (account.plan === "free") return;
      const endedAt = new Date();
      await updateAccount(account.id, { plan: "free", subscriptionId: null, renewsAt: null, endsAt: null, payBy: null, payRetryAt: null, endedAt });
      await tell(mail.backOnFree(local(endedAt)));
    }
  }
}

const running = (account: Account, renewsAt: Date, endsAt: Date | null): BillingEvent => ({ type: "running", customerId: account.customerId!, subscriptionId: account.subscriptionId!, renewsAt, endsAt, card: account.card });
export async function cancelPlan(account: Account) {
  const end = await payments.cancel(account.subscriptionId!);
  await applyBilling(account, running(account, end, end));
}
export async function keepPlan(account: Account) {
  await applyBilling(account, running(account, await payments.resume(account.subscriptionId!), null));
}

/** Run once a day. Ends plans that were not paid in time, or whose last notice never arrived. */
export async function endOverduePlans() {
  const db = await getDb();
  const now = new Date();
  const due = await db.select().from(accounts).where(and(eq(accounts.plan, "paid"), isNotNull(accounts.subscriptionId), or(lt(accounts.payBy, now), lt(accounts.endsAt, now))));
  for (const account of due) {
    await payments.stopNow(account.subscriptionId!);
    await applyBilling(account, { type: "ended" });
  }
}

/* Stripe's notices */
const idOf = (x: string | { id: string } | null | undefined) => (typeof x === "string" ? x : (x?.id ?? null));
const LIVE = ["active", "trialing", "past_due"];

async function accountOf(customer: string | null, accountId?: string | null) {
  const found = await (await getDb()).select().from(accounts).where(accountId ? eq(accounts.id, accountId) : eq(accounts.customerId, customer ?? ""));
  return found[0] as Account | undefined;
}

/** Reads the subscription from Stripe again, so notices that arrive out of order do no harm. */
async function sync(subscriptionId: string) {
  const s = await stripe().subscriptions.retrieve(subscriptionId, { expand: ["default_payment_method"] });
  const account = await accountOf(idOf(s.customer), s.metadata.accountId);
  if (!account) return null;
  const method = s.default_payment_method;
  const card = method && typeof method === "object" && method.card ? `${method.card.brand[0].toUpperCase()}${method.card.brand.slice(1)} ending ${method.card.last4}` : null;
  if (LIVE.includes(s.status)) {
    const end = periodEnd(s);
    await applyBilling(account, { type: "running", customerId: idOf(s.customer)!, subscriptionId: s.id, renewsAt: end, endsAt: s.cancel_at ? new Date(s.cancel_at * 1000) : s.cancel_at_period_end ? end : null, card });
  } else if (account.subscriptionId === s.id && s.status !== "incomplete") {
    await applyBilling(account, { type: "ended" });
  }
  return { account: (await accountOf(null, account.id))!, card };
}

export async function handleStripe(event: Stripe.Event) {
  switch (event.type) {
    case "checkout.session.completed":
    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted": {
      const id = event.type === "checkout.session.completed" ? idOf(event.data.object.subscription) : event.data.object.id;
      if (id) await sync(id);
      return;
    }
    case "invoice.paid":
    case "invoice.payment_failed": {
      const invoice = event.data.object;
      const id = idOf(invoice.parent?.subscription_details?.subscription);
      const found = id && (await sync(id));
      if (!found) return;
      if (event.type === "invoice.payment_failed") {
        // The first payment is made on Stripe's own page, which already says that it failed.
        if (invoice.billing_reason === "subscription_cycle") await applyBilling(found.account, { type: "failed", retryAt: invoice.next_payment_attempt ? new Date(invoice.next_payment_attempt * 1000) : null });
        return;
      }
      const { start, end } = invoice.lines.data[0].period;
      await applyBilling(found.account, {
        type: "paid", amount: invoice.amount_paid / 100, currency: invoice.currency.toUpperCase(), number: invoice.number ?? invoice.id!, url: invoice.hosted_invoice_url ?? "",
        from: new Date(start * 1000), to: new Date(end * 1000), card: found.card,
      });
    }
  }
}
