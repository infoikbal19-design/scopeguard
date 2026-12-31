"use server";

import { eq, sql } from "drizzle-orm";
import { notFound, redirect } from "next/navigation";
import { PATHS } from "@/lib/site";
import { applyBilling } from "@/server/billing";
import { isLocal } from "@/server/config";
import { runDaily } from "@/server/daily";
import { getDb, projects, requests } from "@/server/db";
import { localPeriodEnd } from "@/server/payments";
import { requireAccount } from "@/server/session";
import { DAY, fromNow } from "@/server/time";

/* Buttons on /local. They stand in for the payment provider and for time passing. */
async function me() {
  if (!isLocal) notFound();
  return requireAccount("/local");
}
export async function payLocally(form: FormData) {
  const account = await me();
  const result = form.get("result");
  if (result === "paid") {
    const [now, end] = [new Date(), localPeriodEnd()];
    await applyBilling(account, { type: "running", customerId: `local-${account.id}`, subscriptionId: `local-${account.id}`, renewsAt: end, endsAt: null, card: "Visa ending 4242" });
    await applyBilling(account, { type: "paid", amount: 0, currency: account.currency, number: "LOCAL-1", url: "", from: now, to: end, card: "Visa ending 4242" });
  }
  redirect(`${PATHS.plans}?payment=${result === "paid" || result === "late" ? "done" : result}`);
}
export async function failRenewal() { await applyBilling(await me(), { type: "failed", retryAt: fromNow(4 * DAY) }); redirect(PATHS.plans); }
export async function fixCard() {
  const account = await me();
  if (account.plan === "paid") await applyBilling(account, { type: "paid", amount: 0, currency: account.currency, number: "LOCAL-2", url: "", from: new Date(), to: localPeriodEnd(), card: account.card });
  redirect(PATHS.plans);
}
export async function endPlan() { await applyBilling(await me(), { type: "ended" }); redirect(PATHS.dashboard); }

/** Makes your waiting requests three days older, then does the daily work. */
export async function threeDaysLater() {
  const account = await me();
  const db = await getDb();
  const older = (column: typeof requests.sentAt | typeof requests.resentAt) => sql`${column} - interval '3 days 1 hour'`;
  await db.update(requests).set({ sentAt: older(requests.sentAt), resentAt: older(requests.resentAt) }).where(sql`${requests.status} = 'pending' and ${requests.projectId} in (select id from ${projects} where ${eq(projects.accountId, account.id)})`);
  await runDaily();
  redirect(PATHS.dashboard);
}
