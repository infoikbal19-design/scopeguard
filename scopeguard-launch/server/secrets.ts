import "server-only";
import { createHash, createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";

/** 256 random bits. Used for client links, sessions and links in emails. */
export const newToken = () => randomBytes(32).toString("base64url");
export const hashToken = (token: string) => createHash("sha256").update(token).digest("base64url");

const derive = (password: string, salt: Buffer) =>
  new Promise<Buffer>((done, fail) => scrypt(password.normalize("NFKC"), salt, 64, { N: 2 ** 16, r: 8, p: 1, maxmem: 2 ** 27 }, (e, key) => (e ? fail(e) : done(key))));

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  return `${salt.toString("base64url")}.${(await derive(password, salt)).toString("base64url")}`;
}

/** With no stored password it still does the work, so the time taken does not show which emails have accounts. */
export async function passwordMatches(password: string, stored: string | null) {
  const [salt, key] = (stored ?? "").split(".").map((s) => Buffer.from(s ?? "", "base64url"));
  const given = await derive(password, stored ? salt : randomBytes(16));
  return stored !== null && key.length === given.length && timingSafeEqual(key, given);
}

export function sameText(a: string, b: string) {
  const [x, y] = [a, b].map((s) => createHash("sha256").update(s).digest());
  return timingSafeEqual(x, y);
}

export const hmac = (key: Buffer, text: string) => createHmac("sha256", key).update(text).digest("base64");
