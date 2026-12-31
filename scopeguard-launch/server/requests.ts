import "server-only";
import { and, eq, inArray, isNull, lt, type SQL } from "drizzle-orm";
import { currentTotals, previewChange, sameTotals } from "@/lib/calculations";
import { DAYS_BEFORE_REMINDER } from "@/lib/site";
import type { AnswerRecord, Totals } from "@/lib/types";
import { priceOf, validateRequest, type RequestForm } from "@/lib/validation";
import type { Account } from "./accounts";
import { isLocal } from "./config";
import { accounts, getDb, improvements, messages, projects, requests, type Tx } from "./db";
import { notify, sendEmail } from "./emails/send";
import * as mail from "./emails/templates";
import type { ProjectMail, RequestMail } from "./emails/templates";
import { lockProject, toAnswer, toMessage, type ProjectRow, type RequestRow } from "./projects";
import { DAY, fromNow, toLocal, todayIn } from "./time";

/** A request with its project and owner. By id for the designer, or through the portal for the client. Never of a deleted project. */
export type Found = { request: RequestRow; project: ProjectRow; account: Account };
async function find(where: SQL | undefined, tx?: Tx): Promise<Found | null> {
  const db = tx ?? (await getDb());
  const [row] = await db.select({ request: requests, project: projects, account: accounts }).from(requests)
    .innerJoin(projects, eq(projects.id, requests.projectId)).innerJoin(accounts, eq(accounts.id, projects.accountId)).where(and(where, isNull(projects.deletedAt)));
  return row ?? null;
}
const inPortal = (token: string, id: string) => and(eq(projects.portalToken, token), eq(requests.id, id), inArray(requests.status, ["included", "pending", "approved", "declined", "withdrawn"]));
export const findInPortal = (token: string, id: string, tx?: Tx) => find(inPortal(token, id), tx);
const findOwn = (account: Account, id: string, tx?: Tx) => find(and(eq(requests.id, id), eq(accounts.id, account.id)), tx);

export async function totalsNow(tx: Tx | null, project: ProjectRow): Promise<Totals> {
  const db = tx ?? (await getDb());
  return currentTotals(project, await db.select().from(requests).where(and(eq(requests.projectId, project.id), eq(requests.status, "approved"))));
}

/** Locks the project, then reads the request again. Two answers, or an answer and a withdrawal, can then never both count. */
async function whilePending<T>(where: SQL | undefined, change: (tx: Tx, found: Found) => Promise<T>): Promise<T | null> {
  return (await getDb()).transaction(async (tx) => {
    const first = await find(where, tx);
    if (!first) return null;
    await tx.select().from(projects).where(eq(projects.id, first.project.id)).for("update");
    const found = await find(where, tx);
    return found?.request.status === "pending" ? change(tx, found) : null;
  });
}

/** Why a client's answer did not count. "gone" is a deleted project, or a link that never worked. */
const whyNot = async (token: string, id: string) => ({ ok: false, problem: (await findInPortal(token, id)) ? "closed" : "gone" }) as const;

/* Emails about a project or a request */
type Owned = Pick<Found, "project" | "account">;
export const projectMail = ({ project, account }: Owned): ProjectMail => ({
  business: account.businessName!, project: project.name, projectId: project.id, client: project.client, clientEmail: project.clientEmail, token: project.portalToken,
});
async function mailInfo(found: Found): Promise<RequestMail> {
  const { request: r, project } = found;
  const [idea] = r.improvementId ? await (await getDb()).select({ text: improvements.text }).from(improvements).where(eq(improvements.id, r.improvementId)) : [];
  const price = { cost: r.cost, extraDays: r.extraDays };
  return {
    ...projectMail(found), requestId: r.id, title: r.title, clientMessage: r.clientMessage, reason: r.reason, suggested: idea?.text ?? null, price, change: previewChange(await totalsNow(null, project), price, project.currency),
  };
}
export const toClient = ({ project, account }: Owned) => ({ to: project.clientEmail, sender: { business: account.businessName!, replyTo: account.email } });

/* Drafts */
/** With `improvementId`, the draft answers that improvement. A second one is never started: the first is saved again. */
export async function saveDraft(account: Account, projectId: string, id: string | null, form: RequestForm, improvementId: string | null = null) {
  return (await getDb()).transaction(async (tx) => {
    if (!(await lockProject(tx, account, projectId))) return { ok: false, problem: "locked" } as const;
    const updatedAt = new Date();
    if (!id && improvementId) {
      const [idea] = await tx.select({ request: requests.id }).from(improvements).leftJoin(requests, eq(requests.improvementId, improvements.id)).where(and(eq(improvements.id, improvementId), eq(improvements.projectId, projectId)));
      if (!idea) return { ok: false, problem: "locked" } as const;
      id = idea.request;
    }
    const [row] = id
      ? await tx.update(requests).set({ form, updatedAt }).where(and(eq(requests.id, id), eq(requests.projectId, projectId), eq(requests.status, "draft"))).returning()
      : await tx.insert(requests).values({ projectId, form, updatedAt, improvementId }).returning();
    return row ? ({ ok: true, id: row.id, savedAt: toLocal(updatedAt, account.timeZone) } as const) : ({ ok: false, problem: "locked" } as const);
  });
}

export async function deleteDraft(account: Account, id: string) {
  const found = await findOwn(account, id);
  if (found) await (await getDb()).delete(requests).where(and(eq(requests.id, id), eq(requests.status, "draft")));
  return { ok: true } as const;
}

/** Turns a draft into an included or pending request. */
async function finish(account: Account, id: string, extra: (form: RequestForm) => Partial<RequestRow> | null, clientEmail?: string) {
  return (await getDb()).transaction(async (tx) => {
    const found = await findOwn(account, id, tx);
    if (!found || found.request.status !== "draft" || !(await lockProject(tx, account, found.project.id))) return null;
    const { form } = found.request;
    const status = extra(form);
    if (!status || Object.keys(validateRequest(todayIn(account.timeZone))(form)).length) return null;
    const price = priceOf(form);
    if (clientEmail) await tx.update(projects).set({ clientEmail }).where(eq(projects.id, found.project.id));
    const changed = await tx.update(requests).set({
      ...status, title: form.title.trim(), clientMessage: form.clientMessage.trim(), reason: form.reason.trim(), receivedOn: form.receivedOn, scope: form.scope!,
      hours: price?.hours ?? null, cost: price?.cost ?? 0, extraDays: price?.extraDays ?? 0, createdAt: new Date(), updatedAt: new Date(),
    }).where(and(eq(requests.id, id), eq(requests.status, "draft"))).returning({ id: requests.id });
    return changed.length ? findOwn(account, id, tx) : null;
  });
}

export async function includeRequest(account: Account, id: string) {
  const done = await finish(account, id, (f) => (f.scope === "in" ? { status: "included" } : null));
  if (!done) return { ok: false, problem: "locked" } as const;
  // The client asked for this one, so they are told.
  if (done.request.improvementId) await notify(mail.improvementIncluded(await mailInfo(done)), toClient(done));
  return { ok: true } as const;
}

export async function sendRequest(account: Account, id: string, by: { to: string; message: string } | "link") {
  const now = new Date();
  const email = by === "link" ? null : by;
  const done = await finish(account, id, (f) => (f.scope === "out" ? { status: "pending", sentAt: now, sentBy: email ? "email" : "link", sentMessage: email?.message.trim() ?? null, emailState: email ? "sent" : null, emailStateAt: email ? now : null } : null), email?.to.trim());
  if (!done) return { ok: false, problem: "locked" } as const;
  if (!email) return { ok: true } as const;
  const db = await getDb();
  let emailId: string;
  try {
    emailId = await sendEmail(mail.requestToApprove(await mailInfo(done), email.message.trim()), toClient(done));
  } catch {
    // Nobody has the link yet, so it can safely be a draft again.
    await db.update(requests).set({ status: "draft", sentAt: null, sentBy: null, sentMessage: null, emailState: null, emailStateAt: null }).where(and(eq(requests.id, id), eq(requests.status, "pending")));
    return { ok: false, problem: "notSent" } as const;
  }
  await db.update(requests).set({ emailId }).where(eq(requests.id, id));
  await localDelivery(emailId, done.project.clientEmail);
  return { ok: true } as const;
}

/* While it waits */
export async function sendAgain(account: Account, id: string, newAddress?: string) {
  const found = await findOwn(account, id);
  if (!found || found.request.status !== "pending") return { ok: false, problem: "closed" } as const;
  const db = await getDb();
  if (newAddress) {
    found.project.clientEmail = newAddress.trim();
    await db.update(projects).set({ clientEmail: found.project.clientEmail }).where(eq(projects.id, found.project.id));
  }
  try {
    const { request: r } = found;
    // A client who never got the first email should not read "still waiting".
    const first = r.sentBy === "link" || r.emailState === "failed";
    const info = await mailInfo(found);
    const emailId = await sendEmail(first ? mail.requestToApprove(info, r.sentMessage ?? "") : mail.requestAgain(info, toLocal(r.sentAt!, account.timeZone)), toClient(found));
    const now = new Date();
    await db.update(requests).set({ emailId, emailState: "sent", emailStateAt: now, resentAt: now, sentBy: "email" }).where(eq(requests.id, id));
    await localDelivery(emailId, found.project.clientEmail);
    return { ok: true } as const;
  } catch { return { ok: false, problem: "notSent" } as const; }
}

export async function withdrawRequest(account: Account, id: string) {
  const done = await whilePending(and(eq(requests.id, id), eq(accounts.id, account.id)), async (tx, found) => {
    await tx.update(requests).set({ status: "withdrawn", withdrawnAt: new Date() }).where(eq(requests.id, id));
    return found;
  });
  if (!done) return { ok: false, problem: "closed" } as const;
  if (done.request.sentBy === "email") await notify(mail.requestWithdrawn(await mailInfo(done)), toClient(done));
  return { ok: true } as const;
}

export async function markSeen(account: Account, id: string) {
  if (!(await findOwn(account, id))) return;
  const db = await getDb();
  const now = new Date();
  await db.update(messages).set({ readAt: now }).where(and(eq(messages.requestId, id), eq(messages.from, "client"), isNull(messages.readAt)));
  await db.update(requests).set({ answerSeenAt: now }).where(and(eq(requests.id, id), isNull(requests.answerSeenAt), inArray(requests.status, ["approved", "declined"])));
}

const thread = async (id: string, zone: string) => (await (await getDb()).select().from(messages).where(eq(messages.requestId, id)).orderBy(messages.createdAt)).map((m) => toMessage(m, zone));

async function addMessage(where: SQL | undefined, message: (f: Found) => { from: "client" | "designer"; name: string; text: string }) {
  return whilePending(where, async (tx, found) => {
    const m = message(found);
    await tx.insert(messages).values({ ...m, text: m.text.trim(), name: m.name.trim(), requestId: found.request.id });
    // Answering a question also means that it was read.
    if (m.from === "designer") await tx.update(messages).set({ readAt: new Date() }).where(and(eq(messages.requestId, found.request.id), eq(messages.from, "client"), isNull(messages.readAt)));
    return found;
  });
}

export async function reply(account: Account, id: string, text: string) {
  const done = await addMessage(and(eq(requests.id, id), eq(accounts.id, account.id)), () => ({ from: "designer", name: account.businessName!, text }));
  if (!done) return { ok: false, problem: "closed" } as const;
  await notify(mail.replyToClient(await mailInfo(done), (await thread(id, account.timeZone)).slice(-2)), toClient(done));
  return { ok: true } as const;
}

/* The client's side */
export async function ask(token: string, id: string, form: { name: string; question: string }) {
  const done = await addMessage(inPortal(token, id), () => ({ from: "client", name: form.name, text: form.question }));
  if (!done) return whyNot(token, id);
  if (done.account.emailAnswers) await notify(mail.clientAsked(await mailInfo(done), (await thread(done.request.id, done.account.timeZone)).at(-1)!), { to: done.account.email });
  return { ok: true } as const;
}

export type Answer = { type: "approved"; name: string } | { type: "declined"; comment: string };

/** `seen` is the budget and deadline on the client's screen. The answer, the figures and the time are saved together or not at all. */
export async function answer(token: string, id: string, given: Answer, seen: Totals) {
  const result = await whilePending(inPortal(token, id), async (tx, found) => {
    const { request: r, project } = found;
    const before = await totalsNow(tx, project);
    if (!sameTotals(before, seen)) return "changed" as const;
    const { after } = previewChange(before, r, project.currency);
    const [row] = await tx.update(requests).set({
      status: given.type, answeredAt: new Date(),
      answeredBy: given.type === "approved" ? given.name.trim() : null, clientComment: given.type === "declined" ? given.comment.trim() || null : null,
      budgetBefore: before.budget, budgetAfter: after.budget, deadlineBefore: before.deadline, deadlineAfter: after.deadline,
    }).where(eq(requests.id, r.id)).returning();
    return { ...found, request: row };
  });
  if (!result) return whyNot(token, id);
  if (result === "changed") return { ok: false, problem: "changed" } as const;

  const { account, project, request } = result;
  const info = await mailInfo(result);
  const record: AnswerRecord = toAnswer(request, project.currency, account.timeZone)!;
  await Promise.all([
    notify(mail.answerCopy(info, given.type, record), toClient(result)),
    account.emailAnswers && notify(mail.clientAnswered(info, given.type, record), { to: account.email }),
  ]);
  return { ok: true } as const;
}

/* Notices from the email service, and the daily check */
export async function recordDelivery(emailId: string, state: "delivered" | "failed") {
  const db = await getDb();
  // "Delivered" can arrive after "failed" when notices are out of order. A failure stays a failure.
  const [row] = await db.update(requests).set({ emailState: state, emailStateAt: new Date() }).where(and(eq(requests.emailId, emailId), eq(requests.emailState, "sent"))).returning();
  if (!row || state !== "failed" || row.status !== "pending") return;
  const found = await find(eq(requests.id, row.id));
  if (found) await notify(mail.notDelivered(await mailInfo(found)), { to: found.account.email });
}

/** On your own computer there are no notices, so this gives them at once. */
async function localDelivery(emailId: string, to: string) {
  if (isLocal) await recordDelivery(emailId, to.startsWith("bounce@") ? "failed" : "delivered");
}

/** One email to the designer for each request without an answer, never more. */
export async function remindDesigners() {
  const db = await getDb();
  const late = await db.select({ id: requests.id }).from(requests).innerJoin(projects, eq(projects.id, requests.projectId)).where(and(eq(requests.status, "pending"), isNull(projects.deletedAt), isNull(requests.remindedAt), lt(requests.sentAt, fromNow(-DAYS_BEFORE_REMINDER * DAY))));
  for (const { id } of late) {
    const [mine] = await db.update(requests).set({ remindedAt: new Date() }).where(and(eq(requests.id, id), isNull(requests.remindedAt))).returning();
    const found = mine && (await find(eq(requests.id, id)));
    if (found?.account.emailNoAnswer) await notify(mail.noAnswerYet(await mailInfo(found), toLocal(found.request.sentAt!, found.account.timeZone)), { to: found.account.email });
  }
}

/** The form as the designer typed it. The page has already checked whose it is. */
export const requestForm = async (id: string) => (await (await getDb()).select({ form: requests.form }).from(requests).where(eq(requests.id, id)))[0].form;

export async function waitingRequests(account: Account) {
  return (await getDb()).select({ client: projects.client, title: requests.title }).from(requests).innerJoin(projects, eq(projects.id, requests.projectId)).where(and(eq(projects.accountId, account.id), isNull(projects.deletedAt), eq(requests.status, "pending")));
}
