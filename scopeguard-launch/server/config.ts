import "server-only";
import type { PaidOffer } from "@/lib/plans";

const env = process.env;

/** Local mode keeps data in a folder and stands in for email, Google and payments. It must be asked for by name. */
export const isLocal = env.APP_ENV === "local" && !env.VERCEL;

function need(name: string) {
  const value = env[name];
  if (!value) throw new Error(`${name} is not set. See README.md, "Going live".`);
  return value;
}

const number = (value: string | undefined) => (value && Number(value) > 0 ? Number(value) : null);

export const config = {
  /** Used in emails and by outside services, so it never comes from the visitor's request. */
  get appUrl() { return (env.APP_URL ?? (isLocal ? `http://localhost:${env.PORT ?? 3000}` : need("APP_URL"))).replace(/\/$/, ""); },
  get databaseUrl() { return isLocal ? null : need("DATABASE_URL"); },
  get cronSecret() { return need("CRON_SECRET"); },
  get helpEmail() { return env.HELP_EMAIL ?? null; },
  email: {
    /** The Gmail account that sends every email. Gmail always sends from its own address. */
    get from() { return env.GMAIL_USER ?? (isLocal ? "hello@scopeguard.example" : need("GMAIL_USER")); },
    /** An app password from Google, not the account's own password. */
    get password() { return need("GMAIL_APP_PASSWORD"); },
    get webhookSecret() { return need("RESEND_WEBHOOK_SECRET"); },
  },
  google: env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET ? { id: env.GOOGLE_CLIENT_ID, secret: env.GOOGLE_CLIENT_SECRET } : null,
  stripe: {
    get key() { return need("STRIPE_SECRET_KEY"); },
    get webhookSecret() { return need("STRIPE_WEBHOOK_SECRET"); },
    get priceId() { return need("STRIPE_PRICE_ID"); },
  },
};

/** The price and limit are not decided. Until both are set, the paid plan cannot be bought on the live site. */
export const offer: PaidOffer = { price: env.PAID_PLAN_PRICE || null, limit: number(env.PAID_PROJECT_LIMIT) };
export const offerIsReady = isLocal || (offer.price !== null && offer.limit !== null);
