import { config } from "@/server/config";
import { handleOnce } from "@/server/notices";
import { recordDelivery } from "@/server/requests";
import { isFromEmailService } from "@/server/email-notices";

export async function POST(request: Request) {
  const body = await request.text();
  if (!isFromEmailService(body, request.headers, config.email.webhookSecret)) return new Response("Wrong signature", { status: 400 });
  const event = JSON.parse(body) as { type: string; data: { email_id: string } };
  const state = event.type === "email.delivered" ? "delivered" : ["email.bounced", "email.failed", "email.suppressed"].includes(event.type) ? "failed" : null;
  if (state) await handleOnce(request.headers.get("svix-id")!, () => recordDelivery(event.data.email_id, state));
  return new Response("OK");
}
