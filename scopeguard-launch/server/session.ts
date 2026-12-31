import "server-only";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { PATHS } from "@/lib/site";
import { accountForSession, endSession, startSession, type Account } from "./accounts";
import { config } from "./config";
import { isZone } from "./time";

const SESSION = "session";
export const CLOSED_COOKIE = "closed-account";
const YEAR = 365 * 24 * 3600;

/** The cookie outlives the session, so that we can say "You were logged out" to somebody who was away. */
export async function logInAs(accountId: string) {
  (await cookies()).set(SESSION, await startSession(accountId), { httpOnly: true, sameSite: "lax", secure: config.appUrl.startsWith("https"), path: "/", maxAge: YEAR });
}
export const sessionToken = async () => (await cookies()).get(SESSION)?.value ?? null;
export async function logOutHere() {
  const token = await sessionToken();
  if (token) await endSession(token);
  (await cookies()).delete(SESSION);
}

/** Lets the next page say goodbye, for 10 minutes. */
export async function rememberClosed(email: string) {
  (await cookies()).set(CLOSED_COOKIE, email, { httpOnly: true, sameSite: "lax", secure: config.appUrl.startsWith("https"), path: PATHS.closeAccount, maxAge: 600 });
}

export const currentAccount = cache(async (): Promise<Account | null> => {
  const token = await sessionToken();
  return token ? accountForSession(token) : null;
});

export const isReady = (a: Account) => a.emailConfirmedAt !== null && a.businessName !== null;
/** Where somebody who has just logged in belongs. `next` comes from the address bar, so only paths on this site count. */
export function firstPage(a: Account, next?: string | null) {
  if (!a.emailConfirmedAt) return PATHS.confirmEmail;
  if (!a.businessName) return PATHS.welcome;
  return next && /^\/(?![/\\])[\w\-/?=&%]*$/.test(next) ? next : PATHS.dashboard;
}

const loginPath = (path: string, expired: boolean) => `${PATHS.login}?next=${encodeURIComponent(path)}${expired ? "&expired=1" : ""}`;
/** For a designer's page. Sends everybody else to the right place first. */
export async function requireAccount(path: string) {
  const account = await currentAccount();
  if (!account) redirect(loginPath(path, (await sessionToken()) !== null));
  if (!isReady(account)) redirect(firstPage(account));
  return account;
}

/** The time zone of the person looking at the page, once their browser has told us. */
export async function readerZone() {
  const zone = (await cookies()).get("zone")?.value;
  const name = zone && decodeURIComponent(zone);
  return isZone(name) ? name : undefined;
}
export async function visitor() {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "local";
  return { ip, timeZone: (await readerZone()) ?? "UTC" };
}
