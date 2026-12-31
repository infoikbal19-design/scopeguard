import "server-only";
import { agreedTotals, currentTotals, previewChange } from "@/lib/calculations";
import type { Agreement, AnswerRecord, Change, Improvement, LocalTime, Price, Status, ThreadMessage, Totals } from "@/lib/types";
import { getDb } from "./db";
import { findPortal } from "./improvements";
import { projectRows, toAnswer, toImprovement, toMessage, type RequestRow } from "./projects";
import { localOrNull, toLocal } from "./time";

/* Everything a client's browser receives. Drafts, the hourly rate and the hours are not in it, on purpose. */

/** Who the client is dealing with. On every page of the portal. */
export type PortalFrame = { token: string; business: string; businessEmail: string; project: string; client: string; clientEmail: string; closedAt: LocalTime | null };
export type Suggested = Pick<Improvement, "name" | "text" | "at">;
type Shown = Exclude<Status, "draft">;

export type PortalRequest = {
  id: string; at: LocalTime; title: string; clientMessage: string; reason: string; status: Shown;
  /** Null once a request is withdrawn, and for work that was already agreed. */
  price: Price | null; change: Change | null; answer: AnswerRecord | null;
  messages: ThreadMessage[]; suggested: Suggested | null;
};
export type PortalIdea = Suggested & { id: string; status: "sent" | "seen" | "replied"; reply: ThreadMessage | null };
export type PortalEvent =
  | { kind: "request"; id: string; at: LocalTime; request: PortalRequest }
  | { kind: "idea"; id: string; at: LocalTime; idea: PortalIdea }
  | { kind: "created" | "changed" | "closed"; id: string; at: LocalTime };

export type PortalData = PortalFrame & Agreement & { currency: string; original: Totals; current: Totals; history: PortalEvent[] };

const sentOn = (r: RequestRow) => r.sentAt ?? r.createdAt;

/** Null for a wrong link, a deleted project or a closed account. The page is the same for all of them. */
async function open(token: string, zone?: string) {
  const found = await findPortal(token);
  if (!found) return null;
  const { project, account } = found;
  const local = zone ?? account.timeZone;
  const { own, talk, ideas } = await projectRows(await getDb(), project.id);
  const current = currentTotals(project, own);
  const frame: PortalFrame = {
    token, business: account.businessName!, businessEmail: account.email, project: project.name, client: project.client, clientEmail: project.clientEmail, closedAt: localOrNull(project.closedAt, local),
  };
  const suggestedBy = (r: RequestRow) => {
    const idea = ideas.find((i) => i.id === r.improvementId);
    return idea ? { name: idea.name, text: idea.text, at: toLocal(idea.createdAt, local) } : null;
  };
  const toShown = (r: RequestRow): PortalRequest => {
    const answer = toAnswer(r, project.currency, local);
    const price = r.status === "withdrawn" || r.status === "included" ? null : { cost: r.cost, extraDays: r.extraDays };
    return {
      id: r.id, at: toLocal(sentOn(r), local), title: r.title, clientMessage: r.clientMessage, reason: r.reason, status: r.status as Shown,
      price, change: answer?.change ?? (price && previewChange(current, price, project.currency)), answer,
      messages: talk.filter((m) => m.requestId === r.id).map((m) => toMessage(m, local)), suggested: suggestedBy(r),
    };
  };
  return { project, account, own, ideas, local, current, frame, toShown, ownerId: account.id, projectId: project.id };
}

export async function loadPortal(token: string, zone?: string) {
  const page = await open(token, zone);
  if (!page) return null;
  const { project, own, ideas, local, current, frame, toShown, ownerId, projectId } = page;
  const sent = own.filter((r) => r.status !== "draft");
  const answered = new Set(sent.map((r) => r.improvementId));
  const event = (kind: "created" | "changed" | "closed", at: Date) => ({ when: +at, event: { kind, id: `${kind}-${+at}`, at: toLocal(at, local) } });
  const history: { when: number; event: PortalEvent }[] = [
    ...sent.map((r) => ({ when: +sentOn(r), event: { kind: "request" as const, id: r.id, at: toLocal(sentOn(r), local), request: toShown(r) } })),
    // An improvement that has a request shows as one entry with it.
    ...ideas.filter((i) => !answered.has(i.id)).map((i) => {
      const { id, name, text, at, reply } = toImprovement(i, [], local);
      return { when: +i.createdAt, event: { kind: "idea" as const, id, at, idea: { id, name, text, at, reply, status: reply ? "replied" as const : i.seenAt ? "seen" as const : "sent" as const } } };
    }),
    ...project.agreementChanges.map((at) => event("changed", new Date(at))),
    event("created", project.createdAt),
    ...(project.closedAt ? [event("closed", project.closedAt)] : []),
  ];
  const { deliverables, exclusions, revisionLimit, currency } = project;
  const data: PortalData = { ...frame, deliverables, exclusions, revisionLimit, currency, original: agreedTotals(project), current, history: history.sort((a, b) => b.when - a.when).map((h) => h.event) };
  return { data, ownerId, projectId };
}

/** One request, inside the portal. */
export async function loadPortalRequest(token: string, id: string, zone?: string) {
  const page = await open(token, zone);
  const row = page?.own.find((r) => r.id === id && r.status !== "draft");
  if (!page || !row) return null;
  return { data: { ...page.frame, request: page.toShown(row) }, ownerId: page.ownerId, projectId: page.projectId };
}
export type PortalRequestData = NonNullable<Awaited<ReturnType<typeof loadPortalRequest>>>["data"];

/** Only who it is for, as on "Suggest an improvement". */
export async function loadPortalFrame(token: string, zone?: string) {
  const page = await open(token, zone);
  return page && { data: page.frame, ownerId: page.ownerId, projectId: page.projectId };
}
