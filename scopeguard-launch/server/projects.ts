import "server-only";
import { and, count, desc, eq, inArray, isNotNull, isNull, ne, type SQL } from "drizzle-orm";
import { addDays, currentTotals } from "@/lib/calculations";
import { planUse } from "@/lib/plans";
import { DAYS_BEFORE_REMINDER, DAYS_TO_RESTORE, PATHS } from "@/lib/site";
import type { ChangeRequest, ClientNews, Delivery, Improvement, LocalTime, Mark, Project, ProjectState, ThreadMessage, Totals } from "@/lib/types";
import { cleanList, parseCost, parseWhole, priceOf, type ProjectForm } from "@/lib/validation";
import { lockAccount, updateAccount, type Account } from "./accounts";
import { config, offer } from "./config";
import { getDb, improvements, messages, projects, requests, type Db, type Tx } from "./db";
import { newToken } from "./secrets";
import { DAY, fromNow, localOrNull, toLocal, todayIn } from "./time";

export type ProjectRow = typeof projects.$inferSelect;
export type RequestRow = typeof requests.$inferSelect;
type MessageRow = typeof messages.$inferSelect;
export type ImprovementRow = typeof improvements.$inferSelect;

export const portalLink = (p: ProjectRow) => `${config.appUrl}${PATHS.portal(p.portalToken)}`;

/* From database rows to what the screens use. Times become the reader's local time here, and nowhere else. */
export const toMessage = (m: MessageRow, zone: string): ThreadMessage => ({ id: m.id, from: m.from, name: m.name, text: m.text, at: toLocal(m.createdAt, zone) });

function toDelivery(r: RequestRow, zone: string): Delivery | null {
  if (!r.sentAt || !r.sentBy) return null;
  return { by: r.sentBy, sentAt: toLocal(r.sentAt, zone), resentAt: localOrNull(r.resentAt, zone), state: r.emailState ?? "sent", stateAt: localOrNull(r.emailStateAt, zone) };
}

export const toAnswer = (r: RequestRow, currency: string, zone: string): ChangeRequest["answer"] =>
  r.answeredAt && {
    at: toLocal(r.answeredAt, zone), by: r.answeredBy, comment: r.clientComment,
    change: { currency, before: { budget: r.budgetBefore!, deadline: r.deadlineBefore! }, after: { budget: r.budgetAfter!, deadline: r.deadlineAfter! } },
  };

export const isLate = (r: RequestRow) => r.status === "pending" && (r.resentAt ?? r.sentAt)! < fromNow(-DAYS_BEFORE_REMINDER * DAY);

function markOf(r: RequestRow, talk: MessageRow[]): Mark | null {
  if (r.status === "pending" && talk.some((m) => m.from === "client" && !m.readAt)) return "question";
  if (r.status === "pending" && r.emailState === "failed") return "undelivered";
  return r.answeredAt && !r.answerSeenAt ? "answer" : null;
}

export function toRequest(r: RequestRow, talk: MessageRow[], currency: string, zone: string): ChangeRequest {
  const draft = r.status === "draft" ? r.form : null;
  const price = draft ? priceOf(draft) : null;
  return {
    id: r.id, projectId: r.projectId, status: r.status,
    title: draft ? draft.title.trim() || "Untitled request" : r.title,
    clientMessage: draft ? draft.clientMessage : r.clientMessage, reason: draft ? draft.reason : r.reason,
    scope: draft ? (draft.scope ?? "out") : r.scope, receivedOn: draft ? draft.receivedOn : r.receivedOn!,
    hours: price ? price.hours : r.hours, cost: price ? price.cost : r.cost, extraDays: price ? price.extraDays : r.extraDays,
    savedAt: toLocal(r.updatedAt, zone), improvementId: r.improvementId, delivery: toDelivery(r, zone), answer: toAnswer(r, currency, zone), withdrawnAt: localOrNull(r.withdrawnAt, zone),
    late: isLate(r), mark: markOf(r, talk), messages: talk.map((m) => toMessage(m, zone)),
  };
}

/** A draft is the designer's own business, so the client's status and this one differ only there. */
export function toImprovement(i: ImprovementRow, own: RequestRow[], zone: string): Improvement {
  const request = own.find((r) => r.improvementId === i.id);
  return {
    id: i.id, name: i.name, text: i.text, at: toLocal(i.createdAt, zone), requestId: request?.id ?? null,
    status: request?.status ?? (i.reply ? "replied" : i.seenAt ? "open" : "new"),
    reply: i.reply && i.repliedAt ? { id: i.id, from: "designer", name: i.repliedBy!, text: i.reply, at: toLocal(i.repliedAt, zone) } : null,
  };
}

function toProject(p: ProjectRow, state: ProjectState, lockedOn: LocalTime | null, zone: string): Project {
  const { id, name, client, clientEmail, currency, agreedBudget, agreedDeadline, hourlyRate, deliverables, exclusions, revisionLimit } = p;
  return { id, name, client, clientEmail, currency, agreedBudget, agreedDeadline, hourlyRate, deliverables, exclusions, revisionLimit, state, closedAt: localOrNull(p.closedAt, zone), lockedOn, portal: portalLink(p) };
}

/* Reading */
/** Everything that belongs to one project, newest first. Messages are oldest first. */
export async function projectRows(db: Db | Tx, id: string) {
  const own = await db.select().from(requests).where(eq(requests.projectId, id)).orderBy(desc(requests.createdAt));
  const talk = own.length ? await db.select().from(messages).where(inArray(messages.requestId, own.map((r) => r.id))).orderBy(messages.createdAt) : [];
  const ideas = await db.select().from(improvements).where(eq(improvements.projectId, id)).orderBy(desc(improvements.createdAt));
  return { own, talk, ideas };
}

/** Everything a client did, newest first. Deleting stops when this list grew after the page was opened. */
export function clientNews({ own, talk, ideas }: Awaited<ReturnType<typeof projectRows>>, client: string): ClientNews[] {
  return [
    ...own.filter((r) => r.answeredAt).map((r) => ({ kind: "answer" as const, id: r.id, name: r.answeredBy ?? client, at: +r.answeredAt! })),
    ...talk.filter((m) => m.from === "client").map((m) => ({ kind: "question" as const, id: m.requestId, name: m.name, at: +m.createdAt })),
    ...ideas.map((i) => ({ kind: "improvement" as const, id: i.id, name: i.name, at: +i.createdAt })),
  ].sort((a, b) => b.at - a.at).map(({ kind, id, name }) => ({ kind, id, name }));
}

/** The last day on which a deleted project can be restored. */
export const restoreUntil = (deletedAt: Date, zone: string) => addDays(toLocal(deletedAt, zone).slice(0, 10), DAYS_TO_RESTORE);
export const isRestorable = (p: ProjectRow, zone: string) => p.deletedAt !== null && todayIn(zone) <= restoreUntil(p.deletedAt, zone);

/** A deleted project is left out here, so no page and no change can reach it. */
export async function ownedRows(db: Db | Tx, account: Account) {
  const rows = await db.select().from(projects).where(and(eq(projects.accountId, account.id), isNull(projects.deletedAt))).orderBy(desc(projects.createdAt));
  const use = planUse(account, rows.filter((p) => !p.closedAt).map((p) => p.id), offer);
  return { rows, use, stateOf: (p: ProjectRow): ProjectState => (p.closedAt ? "closed" : use.isReadOnly(p.id) ? "readonly" : "active") };
}

export type ProjectSummary = Pick<Project, "id" | "name" | "client" | "currency" | "state" | "closedAt"> & { totals: Totals; questions: number; answers: number; improvements: number; undelivered: number; waiting: number; sent: number };

export async function listProjects(account: Account, zone: string) {
  const db = await getDb();
  const { rows, use, stateOf } = await ownedRows(db, account);
  const ids = rows.map((p) => p.id);
  const all = ids.length ? await db.select().from(requests).where(and(inArray(requests.projectId, ids), ne(requests.status, "draft"))) : [];
  const unread = all.length ? await db.select().from(messages).where(and(inArray(messages.requestId, all.map((r) => r.id)), eq(messages.from, "client"), isNull(messages.readAt))) : [];
  const ideas = ids.length ? await db.select({ projectId: improvements.projectId }).from(improvements).where(and(inArray(improvements.projectId, ids), isNull(improvements.seenAt))) : [];
  const gone = await db.select().from(projects).where(and(eq(projects.accountId, account.id), isNotNull(projects.deletedAt))).orderBy(desc(projects.deletedAt));
  const list = rows.map((p): ProjectSummary => {
    const own = all.filter((r) => r.projectId === p.id);
    const pending = own.filter((r) => r.status === "pending");
    const marks = own.map((r) => markOf(r, unread.filter((m) => m.requestId === r.id)));
    const { id, name, client, currency } = p;
    return {
      id, name, client, currency, state: stateOf(p), closedAt: localOrNull(p.closedAt, zone), totals: currentTotals(p, own), sent: own.length, waiting: pending.length,
      questions: unread.filter((m) => pending.some((r) => r.id === m.requestId)).length, answers: marks.filter((m) => m === "answer").length, improvements: ideas.filter((i) => i.projectId === p.id).length, undelivered: marks.filter((m) => m === "undelivered").length,
    };
  });
  // News first, then the ones that wait for a client, then the rest. Newest first inside each group.
  const rank = (p: ProjectSummary) => (p.questions || p.answers || p.improvements ? 0 : p.undelivered ? 1 : p.waiting ? 2 : 3);
  const open = list.filter((p) => p.state !== "closed").sort((a, b) => rank(a) - rank(b));
  const closed = list.filter((p) => p.state === "closed").sort((a, b) => b.closedAt!.localeCompare(a.closedAt!));
  const deleted = gone.filter((p) => isRestorable(p, zone)).map((p) => ({ id: p.id, name: p.name, client: p.client, deletedAt: toLocal(p.deletedAt!, zone), until: restoreUntil(p.deletedAt!, zone) }));
  return { open, closed, deleted, plan: { used: use.used, limit: Number.isFinite(use.limit) ? use.limit : null, canCreate: use.canCreate, mustChoose: use.mustChoose } };
}
export type ProjectList = Awaited<ReturnType<typeof listProjects>>;

/** One project with its requests. Null when it does not exist, or belongs to somebody else. */
export async function loadProject(account: Account, id: string, zone: string) {
  const db = await getDb();
  const { rows, stateOf } = await ownedRows(db, account);
  const row = rows.find((p) => p.id === id);
  if (!row) return null;
  const all = await projectRows(db, id);
  const { own, talk, ideas } = all;
  const started = own.filter((r) => r.status !== "draft").map((r) => r.sentAt ?? r.updatedAt).sort((a, b) => +a - +b)[0] ?? null;
  const list = own.map((r) => toRequest(r, talk.filter((m) => m.requestId === r.id), row.currency, zone));
  return {
    project: toProject(row, stateOf(row), localOrNull(started, zone), zone),
    requests: [...list.filter((r) => r.status === "draft"), ...list.filter((r) => r.status !== "draft")],
    improvements: ideas.map((i) => toImprovement(i, own, zone)),
    current: currentTotals(row, list),
    /** How often the client wrote or answered so far. */
    clientWrites: clientNews(all, row.client).length,
  };
}
export type ProjectPageData = NonNullable<Awaited<ReturnType<typeof loadProject>>>;

/** Finds and locks a project for a change. Null unless it is the designer's own and can be changed now. */
export async function lockProject(tx: Tx, account: Account, id: string) {
  const { rows, stateOf } = await ownedRows(tx, await lockAccount(tx, account.id));
  const row = rows.find((p) => p.id === id);
  if (!row || stateOf(row) !== "active") return null;
  await tx.select().from(projects).where(eq(projects.id, id)).for("update");
  return row;
}

/* Changing */
const values = (f: ProjectForm) => ({
  name: f.name.trim(), client: f.client.trim(), clientEmail: f.clientEmail.trim(), agreedBudget: parseCost(f.budget)!, agreedDeadline: f.deadline, hourlyRate: parseCost(f.hourlyRate)!,
  deliverables: cleanList(f.deliverables), exclusions: cleanList(f.exclusions), revisionLimit: parseWhole(f.revisions)!,
});

export async function createProject(account: Account, form: ProjectForm) {
  return (await getDb()).transaction(async (tx) => {
    const { use } = await ownedRows(tx, await lockAccount(tx, account.id));
    if (!use.canCreate) return { ok: false, problem: "limit" } as const;
    const [row] = await tx.insert(projects).values({ ...values(form), accountId: account.id, currency: account.currency, portalToken: newToken() }).returning();
    return { ok: true, id: row.id } as const;
  });
}

/** The parts of the agreement that the client can read. Only these count as a change for them. */
const CLIENT_READS = ["name", "client", "agreedBudget", "agreedDeadline", "deliverables", "exclusions", "revisionLimit"] as const;

const countRequests = async (tx: Tx, projectId: string, where: SQL) =>
  (await tx.select({ n: count() }).from(requests).where(and(eq(requests.projectId, projectId), where)))[0].n;

export async function editProject(account: Account, id: string, form: ProjectForm) {
  return (await getDb()).transaction(async (tx) => {
    const row = await lockProject(tx, account, id);
    if (!row || (await countRequests(tx, id, ne(requests.status, "draft")))) return { ok: false, problem: "locked" } as const;
    const next = values(form);
    const changed = CLIENT_READS.some((key) => JSON.stringify(next[key]) !== JSON.stringify(row[key]));
    await tx.update(projects).set({ ...next, ...(changed && { agreementChanges: [...row.agreementChanges, new Date().toISOString()] }) }).where(eq(projects.id, id));
    return { ok: true } as const;
  });
}

export async function closeProject(account: Account, id: string) {
  return (await getDb()).transaction(async (tx) => {
    if (!(await lockProject(tx, account, id))) return { ok: false, problem: "locked" } as const;
    if (await countRequests(tx, id, eq(requests.status, "pending"))) return { ok: false, problem: "waiting" } as const;
    await tx.delete(requests).where(and(eq(requests.projectId, id), eq(requests.status, "draft")));
    await tx.update(projects).set({ closedAt: new Date() }).where(eq(projects.id, id));
    return { ok: true } as const;
  });
}

export async function chooseActive(account: Account, id: string) {
  const { rows } = await ownedRows(await getDb(), account);
  if (!rows.some((p) => p.id === id && !p.closedAt)) return { ok: false, problem: "locked" } as const;
  await updateAccount(account.id, { activeProjectId: id });
  return { ok: true } as const;
}
