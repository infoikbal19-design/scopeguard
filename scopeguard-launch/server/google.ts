import "server-only";
import { createHash } from "node:crypto";
import { PATHS } from "@/lib/site";
import { config } from "./config";

/* Google sign-in, with the standard code flow. `state` and the verifier stop a stolen answer from being used. */
const redirectUri = () => `${config.appUrl}${PATHS.google}/callback`;

export function googleUrl(state: string, verifier: string) {
  const query = new URLSearchParams({
    client_id: config.google!.id, redirect_uri: redirectUri(), response_type: "code", scope: "openid email", prompt: "select_account",
    state, code_challenge: createHash("sha256").update(verifier).digest("base64url"), code_challenge_method: "S256",
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${query}`;
}

export async function googlePerson(code: string, verifier: string) {
  const signal = AbortSignal.timeout(10_000);
  const { id, secret } = config.google!;
  const token = await fetch("https://oauth2.googleapis.com/token", { method: "POST", signal, body: new URLSearchParams({ code, client_id: id, client_secret: secret, redirect_uri: redirectUri(), grant_type: "authorization_code", code_verifier: verifier }) });
  if (!token.ok) throw new Error(`Google answered ${token.status}`);
  const { access_token } = (await token.json()) as { access_token: string };
  const answer = await fetch("https://openidconnect.googleapis.com/v1/userinfo", { signal, headers: { Authorization: `Bearer ${access_token}` } });
  const person = (await answer.json()) as { sub?: string; email?: string; email_verified?: boolean };
  if (!person.sub || !person.email || !person.email_verified) throw new Error("Google did not confirm the address");
  return { googleId: person.sub, email: person.email };
}
