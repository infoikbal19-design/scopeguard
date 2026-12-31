import "server-only";
import { and, eq, gt, lt, ne } from "drizzle-orm";
import { DAYS_EXPORT_KEPT, DAYS_TO_RESTORE } from "@/lib/site";
import type { BusinessForm } from "@/lib/validation";
import { parseCost } from "@/lib/validation";
import { clearTries, countTry, isBlocked } from "./attempts";
import { accounts, dataExports, emailLinks, getDb, improvements, messages, projects, requests, sessions, type Tx } from "./db";
import { notify, sendEmail } from "./emails/send";
import * as mail from "./emails/templates";
import { payments } from "./payments";
import { hashPassword, hashToken, newToken, passwordMatches } from "./secrets";
import { DAY, HOUR, MINUTE, fromNow, toLocal } from "./time";

export type Account = typeof accounts.$inferSelect;
const normal = (email: string) => email.trim().toLowerCase();
const SESSION_DAYS = 30;

async function findByEmail(email: string) {
  return (await (await getDb()).select().from(accounts).where(eq(accounts.email, normal(email))))[0] as Account | undefined;
}
const update = async (id: string, values: Partial<Account>) => (await (await getDb()).update(accounts).set(values).where(eq(accounts.id, id)).returning())[0];
export { update as updateAccount };

/* Sessions */
export async function startSession(accountId: string) {
  const token = newToken();
  await (await getDb()).insert(sessions).values({ hash: hashToken(token), accountId, expiresAt: fromNow(SESSION_DAYS * DAY) });
  return token;
}
/** Each visit keeps the session going. After 30 days away, it ends. */
export async function accountForSession(token: string): Promise<Account | null> {
  const db = await getDb();
  const hash = hashToken(token);
  const [row] = await db.select({ account: accounts, expiresAt: sessions.expiresAt }).from(sessions).innerJoin(accounts, eq(accounts.id, sessions.accountId)).where(and(eq(sessions.hash, hash), gt(sessions.expiresAt, new Date())));
  if (!row) return null;
  if (row.expiresAt < fromNow((SESSION_DAYS - 1) * DAY)) await db.update(sessions).set({ expiresAt: fromNow(SESSION_DAYS * DAY) }).where(eq(sessions.hash, hash));
  return row.account;
}
export const endSession = async (token: string) => { await (await getDb()).delete(sessions).where(eq(sessions.hash, hashToken(token))); };

/* Links in emails */
type LinkKind = typeof emailLinks.$inferSelect["kind"];
const LINK_TIME: Record<LinkKind, number> = { confirm: DAY, change: DAY, reset: HOUR };

/** A new link always replaces the older one of its kind. */
async function newLink(accountId: string, kind: LinkKind, email: string) {
  const db = await getDb();
  const token = newToken();
  await db.transaction(async (tx) => {
    await tx.delete(emailLinks).where(and(eq(emailLinks.accountId, accountId), eq(emailLinks.kind, kind)));
    await tx.insert(emailLinks).values({ hash: hashToken(token), accountId, kind, email, expiresAt: fromNow(LINK_TIME[kind]) });
  });
  return token;
}
export async function findLink(token: string, ...kinds: LinkKind[]) {
  const [link] = await (await getDb()).select().from(emailLinks).where(and(eq(emailLinks.hash, hashToken(token)), gt(emailLinks.expiresAt, new Date())));
  return link && kinds.includes(link.kind) ? link : null;
}

/* Signing up and logging in */
type Visitor = { ip: string; timeZone: string };

export async function signUp(form: { email: string; password: string }, { ip, timeZone }: Visitor) {
  if (!(await countTry("signup", ip))) return { ok: false, problem: "tooMany" } as const;
  if (await findByEmail(form.email)) return { ok: false, problem: "emailUsed" } as const;
  const [account] = await (await getDb()).insert(accounts).values({ email: normal(form.email), passwordHash: await hashPassword(form.password), timeZone }).onConflictDoNothing().returning();
  if (!account) return { ok: false, problem: "emailUsed" } as const;
  // If this email fails, the account still exists, and the next page can send another.
  await notify(mail.confirmEmail(await newLink(account.id, "confirm", account.email)), { to: account.email });
  return { ok: true, account } as const;
}

export async function logIn(form: { email: string; password: string }, ip: string) {
  // By address and network together, so that a stranger cannot lock somebody else out.
  const who = `${normal(form.email)}|${ip}`;
  if (await isBlocked("login", who)) return { ok: false, problem: "tooMany" } as const;
  const account = await findByEmail(form.email);
  if (!(await passwordMatches(form.password, account?.passwordHash ?? null)) || !account) {
    await countTry("login", who);
    return { ok: false, problem: (await isBlocked("login", who)) ? "tooMany" : "wrong" } as const;
  }
  await clearTries("login", who);
  return { ok: true, account } as const;
}

export async function googleAccount({ googleId, email, timeZone }: { googleId: string; email: string; timeZone: string }) {
  const db = await getDb();
  const [known] = await db.select().from(accounts).where(eq(accounts.googleId, googleId));
  if (known) return known;
  const existing = await findByEmail(email);
  if (existing) {
    // Somebody else may have signed up with this address without owning it. Google proves who does, so their password goes.
    if (!existing.emailConfirmedAt) {
      await db.delete(sessions).where(eq(sessions.accountId, existing.id));
      return update(existing.id, { googleId, emailConfirmedAt: new Date(), passwordHash: null });
    }
    return update(existing.id, { googleId });
  }
  return (await db.insert(accounts).values({ email: normal(email), googleId, emailConfirmedAt: new Date(), timeZone }).returning())[0];
}

/* Confirming an address */
export async function sendConfirmation(account: Account) {
  if (!(await countTry("email", account.id))) return { ok: false, problem: "tooMany" } as const;
  const [last] = await (await getDb()).select().from(emailLinks).where(and(eq(emailLinks.accountId, account.id), eq(emailLinks.kind, "confirm")));
  if (last && last.email === account.email && last.createdAt > fromNow(-MINUTE)) return { ok: false, problem: "tooSoon" } as const;
  try {
    await sendEmail(mail.confirmEmail(await newLink(account.id, "confirm", account.email)), { to: account.email });
    return { ok: true } as const;
  } catch { return { ok: false, problem: "notSent" } as const; }
}

/** Only before the first address is confirmed. */
export async function correctEmail(account: Account, email: string) {
  if (account.emailConfirmedAt) return { ok: false, problem: "emailUsed" } as const;
  const owner = await findByEmail(email);
  if (owner && owner.id !== account.id) return { ok: false, problem: "emailUsed" } as const;
  return sendConfirmation(await update(account.id, { email: normal(email) }));
}

export async function confirmAddress(token: string) {
  const link = await findLink(token, "confirm", "change");
  if (!link) return { ok: false, problem: "tooOld" } as const;
  const db = await getDb();
  const [before] = await db.select().from(accounts).where(eq(accounts.id, link.accountId));
  const changing = link.kind === "change";
  if (changing ? before.newEmail !== link.email : before.email !== link.email) return { ok: false, problem: "tooOld" } as const;
  const owner = await findByEmail(link.email);
  if (owner && owner.id !== before.id) return { ok: false, problem: "tooOld" } as const;
  await update(before.id, { email: link.email, newEmail: null, emailConfirmedAt: before.emailConfirmedAt ?? new Date() });
  await db.delete(emailLinks).where(eq(emailLinks.hash, link.hash));
  if (changing) await notify(mail.emailChanged(link.email), { to: before.email });
  return { ok: true, kind: changing ? "change" : "confirm", accountId: before.id } as const;
}

/* Changing the address */
export async function askNewEmail(account: Account, form: { email: string; password: string }) {
  if (!(await countTry("email", account.id))) return { ok: false, problem: "tooMany" } as const;
  if (!(await passwordMatches(form.password, account.passwordHash))) return { ok: false, problem: "wrongPassword" } as const;
  if (await findByEmail(form.email)) return { ok: false, problem: "emailUsed" } as const;
  return sendNewEmailLink(await update(account.id, { newEmail: normal(form.email) }));
}
export async function sendNewEmailLink(account: Account) {
  if (!account.newEmail || !(await countTry("email", account.id))) return { ok: false, problem: "tooMany" } as const;
  try {
    await sendEmail(mail.confirmNewEmail(await newLink(account.id, "change", account.newEmail)), { to: account.newEmail });
    return { ok: true } as const;
  } catch { return { ok: false, problem: "notSent" } as const; }
}

/* Passwords */
export async function askReset(email: string, ip: string) {
  // The answer is the same with or without an account, so nobody can test which emails have one.
  if (!(await countTry("email", `${normal(email)}|${ip}`))) return;
  const account = await findByEmail(email);
  if (account) await notify(mail.resetPassword(await newLink(account.id, "reset", account.email)), { to: account.email });
}

async function setPassword(account: Account, password: string, keepSession?: string) {
  const db = await getDb();
  await update(account.id, { passwordHash: await hashPassword(password) });
  await db.delete(sessions).where(and(eq(sessions.accountId, account.id), keepSession ? ne(sessions.hash, hashToken(keepSession)) : undefined));
  await notify(mail.passwordChanged(toLocal(new Date(), account.timeZone)), { to: account.email });
}

export async function resetPassword(token: string, password: string) {
  const link = await findLink(token, "reset");
  if (!link) return { ok: false, problem: "tooOld" } as const;
  const db = await getDb();
  // Removing the link first means that it works once, even if it is pressed twice.
  const used = await db.delete(emailLinks).where(eq(emailLinks.hash, link.hash)).returning();
  if (!used.length) return { ok: false, problem: "tooOld" } as const;
  // Opening this link also proves that the address is theirs.
  const [found] = await db.select().from(accounts).where(eq(accounts.id, link.accountId));
  const account = found.emailConfirmedAt || found.email !== link.email ? found : await update(found.id, { emailConfirmedAt: new Date() });
  await setPassword(account, password);
  return { ok: true, account } as const;
}

export async function changePassword(account: Account, form: { current: string; password: string }, session: string) {
  if (await isBlocked("login", account.id)) return { ok: false, problem: "tooMany" } as const;
  if (!(await passwordMatches(form.current, account.passwordHash))) {
    await countTry("login", account.id);
    return { ok: false, problem: "wrongPassword" } as const;
  }
  await setPassword(account, form.password, session);
  return { ok: true } as const;
}

export const saveBusiness = (id: string, form: BusinessForm, timeZone: string) =>
  update(id, { businessName: form.businessName.trim(), currency: form.currency, hourlyRate: parseCost(form.hourlyRate)!, timeZone });

/* The designer's data */
const without = <T extends object>(row: T, ...keys: (keyof T)[]) => Object.fromEntries(Object.entries(row).filter(([key]) => !keys.includes(key as keyof T)));

export async function makeExport(account: Account) {
  const db = await getDb();
  const owned = await db.select().from(projects).where(eq(projects.accountId, account.id));
  const rows = await db.select({ request: requests }).from(requests).innerJoin(projects, eq(projects.id, requests.projectId)).where(eq(projects.accountId, account.id));
  const talk = await db.select({ message: messages }).from(messages).innerJoin(requests, eq(requests.id, messages.requestId)).innerJoin(projects, eq(projects.id, requests.projectId)).where(eq(projects.accountId, account.id));
  const ideas = await db.select({ idea: improvements }).from(improvements).innerJoin(projects, eq(projects.id, improvements.projectId)).where(eq(projects.accountId, account.id));
  const { email, businessName, currency, hourlyRate, timeZone, plan, createdAt } = account;
  const content = JSON.stringify({
    madeAt: new Date(), account: { email, businessName, currency, hourlyRate, timeZone, plan, createdAt },
    projects: owned.map((project) => ({
      ...without(project, "accountId", "portalToken"),
      improvements: ideas.filter((i) => i.idea.projectId === project.id).map((i) => i.idea),
      requests: rows.filter((r) => r.request.projectId === project.id).map(({ request }) => ({ ...without(request, "emailId"), messages: talk.filter((t) => t.message.requestId === request.id).map((t) => t.message) })),
    })),
  }, null, 2);
  await db.delete(dataExports).where(eq(dataExports.accountId, account.id));
  const [file] = await db.insert(dataExports).values({ accountId: account.id, content, expiresAt: fromNow(DAYS_EXPORT_KEPT * DAY) }).returning();
  await notify(mail.dataReady(file.id, toLocal(file.expiresAt, account.timeZone)), { to: account.email });
  return file;
}
export async function latestExport(accountId: string) {
  return (await (await getDb()).select().from(dataExports).where(and(eq(dataExports.accountId, accountId), gt(dataExports.expiresAt, new Date()))))[0] ?? null;
}

export async function closeAccount(account: Account, typed: string) {
  if (normal(typed) !== account.email) return { ok: false, problem: "noMatch" } as const;
  if (account.subscriptionId) await payments.stopNow(account.subscriptionId); // If this fails, nothing is deleted
  await (await getDb()).delete(accounts).where(eq(accounts.id, account.id)); // Projects, requests and links go with it
  await notify(mail.accountClosed(toLocal(new Date(), account.timeZone)), { to: account.email });
  return { ok: true } as const;
}

/** Locks the account's row, so that two steps at once cannot both pass a check. */
export async function lockAccount(tx: Tx, id: string) {
  return (await tx.select().from(accounts).where(eq(accounts.id, id)).for("update"))[0];
}

/** Run once a day. */
export async function clearOld() {
  const db = await getDb();
  const now = new Date();
  await Promise.all([sessions, emailLinks, dataExports].map((t) => db.delete(t).where(lt(t.expiresAt, now))));
  // One day more than promised, so that the last day counts in every time zone.
  await db.delete(projects).where(lt(projects.deletedAt, fromNow(-(DAYS_TO_RESTORE + 1) * DAY)));
}
