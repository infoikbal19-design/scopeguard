import "server-only";
import Stripe from "stripe";
import { PATHS } from "@/lib/site";
import { config, isLocal } from "./config";

type Payer = { id: string; email: string; customerId: string | null };

/** What the app needs from a payment provider. It never sees a card number. */
type Payments = {
  checkoutUrl(payer: Payer): Promise<string>;
  /** The provider's page for changing the card and seeing receipts. */
  cardUrl(payer: Payer): Promise<string>;
  /** Both return the end of the period that is already paid for. */
  cancel(subscriptionId: string): Promise<Date>;
  resume(subscriptionId: string): Promise<Date>;
  stopNow(subscriptionId: string): Promise<void>;
};

let client: Stripe | undefined;
export const stripe = () => (client ??= new Stripe(config.stripe.key));
export const periodEnd = (s: Stripe.Subscription) => new Date(s.items.data[0].current_period_end * 1000);
const back = (query: string) => `${config.appUrl}${PATHS.plans}${query}`;

const live: Payments = {
  async checkoutUrl({ id, email, customerId }) {
    const session = await stripe().checkout.sessions.create({
      mode: "subscription", line_items: [{ price: config.stripe.priceId, quantity: 1 }], client_reference_id: id,
      ...(customerId ? { customer: customerId } : { customer_email: email }),
      subscription_data: { metadata: { accountId: id } },
      success_url: back("?payment=done"), cancel_url: back("?payment=stopped"),
    });
    return session.url!;
  },
  cardUrl: async ({ customerId }) => (await stripe().billingPortal.sessions.create({ customer: customerId!, return_url: back("") })).url,
  cancel: async (id) => periodEnd(await stripe().subscriptions.update(id, { cancel_at_period_end: true })),
  resume: async (id) => periodEnd(await stripe().subscriptions.update(id, { cancel_at_period_end: false })),
  async stopNow(id) {
    const { status } = await stripe().subscriptions.retrieve(id);
    if (status !== "canceled" && status !== "incomplete_expired") await stripe().subscriptions.cancel(id);
  },
};

const inOneMonth = () => { const d = new Date(); d.setUTCMonth(d.getUTCMonth() + 1); return d; };
/** Stands in for the provider on your own computer. `/local` has a page for each step. */
const local: Payments = {
  checkoutUrl: async () => "/local/pay",
  cardUrl: async () => "/local/card",
  cancel: async () => inOneMonth(),
  resume: async () => inOneMonth(),
  stopNow: async () => {},
};

export const payments = isLocal ? local : live;
export const localPeriodEnd = inOneMonth;
