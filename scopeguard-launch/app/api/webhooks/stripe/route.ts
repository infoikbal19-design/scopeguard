import type Stripe from "stripe";
import { handleStripe } from "@/server/billing";
import { config } from "@/server/config";
import { handleOnce } from "@/server/notices";
import { stripe } from "@/server/payments";

export async function POST(request: Request) {
  let event: Stripe.Event;
  try { event = await stripe().webhooks.constructEventAsync(await request.text(), request.headers.get("stripe-signature") ?? "", config.stripe.webhookSecret); }
  catch { return new Response("Wrong signature", { status: 400 }); }
  await handleOnce(event.id, () => handleStripe(event));
  return new Response("OK");
}
