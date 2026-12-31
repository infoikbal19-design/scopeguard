import "server-only";
import { hmac, sameText } from "./secrets";
import { MINUTE } from "./time";

/** Resend signs its notices in the Svix way: "id.time.body", with a secret that starts with whsec_. */
export function isFromEmailService(body: string, headers: Headers, secret: string) {
  const [id, time, signatures] = ["svix-id", "svix-timestamp", "svix-signature"].map((name) => headers.get(name) ?? "");
  if (!id || Math.abs(Date.now() - Number(time) * 1000) > 5 * MINUTE || Number.isNaN(Number(time))) return false;
  const expected = hmac(Buffer.from(secret.replace(/^whsec_/, ""), "base64"), `${id}.${time}.${body}`);
  return signatures.split(" ").some((s) => sameText(s.split(",")[1] ?? "", expected));
}
