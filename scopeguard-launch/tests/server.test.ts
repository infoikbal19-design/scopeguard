import { eq } from "drizzle-orm";
import { beforeEach, describe, expect, it } from "vitest";
import { EMPTY_REQUEST, type ProjectForm, type RequestForm } from "@/lib/validation";
import * as A from "@/server/accounts";
import { applyBilling } from "@/server/billing";
import { accounts, getDb, improvements, outbox, projects, requests } from "@/server/db";
import * as D from "@/server/deleted-projects";
import * as I from "@/server/improvements";
import { loadPortal, loadPortalFrame, loadPortalRequest } from "@/server/portal";
import * as P from "@/server/projects";
import * as R from "@/server/requests";
import { todayIn } from "@/server/time";

/* The rules that matter most, against a real Postgres in memory. */
const visitor = { ip: "1.1.1.1", timeZone: "UTC" };
const PASSWORD = "a long password";
let n = 0;
const mails = async (to?: string) => (await (await getDb()).select().from(outbox).orderBy(outbox.createdAt)).filter((m) => !to || m.to === to);
const linkIn = (text: string) => text.match(/\/(?:confirm|reset)\/([\w-]+)/)![1];
const fresh = async (a: A.Account) => (await (await getDb()).select().from(accounts).where(eq(accounts.id, a.id)))[0];

async function designer() {
  const signed = await A.signUp({ email: `sam${++n}@alder.example`, password: PASSWORD }, { ...visitor, ip: `10.0.0.${n}` });
  if (!signed.ok) throw new Error(signed.problem);
  await A.confirmAddress(linkIn((await mails(signed.account.email))[0].text));
  return A.saveBusiness(signed.account.id, { businessName: "Alder Studio", currency: "USD", hourlyRate: "40" }, "UTC");
}
const projectForm: ProjectForm = { name: "Website redesign", client: "Harbor Bakery", clientEmail: "nadia@harbor.example", budget: "3,000", deadline: "2027-01-29", hourlyRate: "40", deliverables: ["Home page", " "], exclusions: ["Payments"], revisions: "2" };
const requestForm: RequestForm = { ...EMPTY_REQUEST, clientMessage: "Could customers order online?", title: "Online ordering page", receivedOn: todayIn("UTC"), scope: "out", reason: "Not in the agreement", hours: "20", extraDays: "7", cost: "800" };

async function project(a: A.Account, form = projectForm) {
  const made = await P.createProject(a, form);
  if (!made.ok) throw new Error(made.problem);
  return made.id;
}
async function sent(a: A.Account, projectId: string, by: Parameters<typeof R.sendRequest>[2] = { to: "nadia@harbor.example", message: "Hello" }, form = requestForm) {
  const draft = await R.saveDraft(a, projectId, null, form);
  if (!draft.ok) throw new Error(draft.problem);
  expect(await R.sendRequest(a, draft.id, by)).toEqual({ ok: true });
  return { id: draft.id, token: await portalToken(projectId) };
}
const portalToken = async (projectId: string) => (await (await getDb()).select().from(projects).where(eq(projects.id, projectId)))[0].portalToken;
const view = async (a: A.Account, id: string) => (await P.loadProject(await fresh(a), id, "UTC"))!;
const before = { budget: 3000, deadline: "2027-01-29" };
type Sent = { id: string; token: string };
const approve = ({ token, id }: Sent, seen = before) => R.answer(token, id, { type: "approved", name: " Nadia Cole " }, seen);

/** Returns the new improvement's id. */
async function suggest(projectId: string, text = "Could the menu have photos?") {
  expect(await I.suggest(await portalToken(projectId), { name: "Nadia Cole", text })).toEqual({ ok: true });
  return (await (await getDb()).select().from(improvements).where(eq(improvements.projectId, projectId))).find((i) => i.text === text)!.id;
}

let sam: A.Account;
beforeEach(async () => { sam = await designer(); });

describe("accounts", () => {
  it("confirms the address once, and a newer link replaces the older one", async () => {
    const made = await A.signUp({ email: "New@Alder.example", password: PASSWORD }, visitor);
    if (!made.ok) throw new Error();
    expect(made.account.email).toBe("new@alder.example");
    const first = linkIn((await mails("new@alder.example"))[0].text);
    expect(await A.sendConfirmation(made.account)).toMatchObject({ problem: "tooSoon" });
    expect(await A.correctEmail(made.account, sam.email)).toMatchObject({ problem: "emailUsed" });
    expect(await A.correctEmail(made.account, "right@alder.example")).toEqual({ ok: true });
    expect(await A.confirmAddress(first)).toMatchObject({ problem: "tooOld" });
    const second = linkIn((await mails("right@alder.example"))[0].text);
    expect(await A.confirmAddress(second)).toMatchObject({ ok: true, kind: "confirm" });
    expect(await A.confirmAddress(second)).toMatchObject({ problem: "tooOld" });
  });
  it("does not say which part of a login is wrong, and stops after five tries", async () => {
    expect(await A.logIn({ email: "nobody@alder.example", password: "x" }, "2.2.2.2")).toEqual({ ok: false, problem: "wrong" });
    for (let i = 0; i < 4; i++) expect(await A.logIn({ email: sam.email, password: "wrong" }, "2.2.2.2")).toEqual({ ok: false, problem: "wrong" });
    expect(await A.logIn({ email: sam.email, password: "wrong" }, "2.2.2.2")).toEqual({ ok: false, problem: "tooMany" });
    expect(await A.logIn({ email: sam.email, password: PASSWORD }, "2.2.2.2")).toEqual({ ok: false, problem: "tooMany" });
    expect(await A.logIn({ email: sam.email.toUpperCase(), password: PASSWORD }, "3.3.3.3")).toMatchObject({ ok: true });
  });
  it("resets a password once, and logs out every device", async () => {
    const session = await A.startSession(sam.id);
    await A.askReset(sam.email, "1.1.1.1");
    await A.askReset("nobody@alder.example", "1.1.1.1");
    expect(await mails("nobody@alder.example")).toEqual([]);
    const token = linkIn((await mails(sam.email)).at(-1)!.text);
    expect(await A.resetPassword(token, "another password")).toMatchObject({ ok: true });
    expect(await A.resetPassword(token, "third password")).toMatchObject({ problem: "tooOld" });
    expect(await A.accountForSession(session)).toBeNull();
    expect(await A.logIn({ email: sam.email, password: "another password" }, "4.4.4.4")).toMatchObject({ ok: true });
  });
  it("changes the address only after the new one is confirmed, and tells the old one", async () => {
    expect(await A.askNewEmail(sam, { email: "x@alder.example", password: "wrong" })).toMatchObject({ problem: "wrongPassword" });
    expect(await A.askNewEmail(sam, { email: `hello${n}@alder.example`, password: PASSWORD })).toEqual({ ok: true });
    expect((await fresh(sam)).email).toBe(sam.email);
    expect(await A.confirmAddress(linkIn((await mails(`hello${n}@alder.example`))[0].text))).toMatchObject({ kind: "change" });
    expect((await fresh(sam)).email).toBe(`hello${n}@alder.example`);
    expect((await mails(sam.email)).at(-1)!.subject).toBe("Your email was changed");
  });
  it("Google takes over an account whose address was never confirmed", async () => {
    const made = await A.signUp({ email: "victim@alder.example", password: PASSWORD }, visitor);
    if (!made.ok) throw new Error();
    const session = await A.startSession(made.account.id);
    expect(await A.googleAccount({ googleId: "g1", email: "victim@alder.example", timeZone: "UTC" })).toMatchObject({ id: made.account.id, passwordHash: null });
    expect(await A.accountForSession(session)).toBeNull();
  });
  it("closes the account with everything in it", async () => {
    const request = await sent(sam, await project(sam));
    expect(await A.closeAccount(sam, "other@alder.example")).toMatchObject({ problem: "noMatch" });
    expect(await A.closeAccount(sam, sam.email)).toEqual({ ok: true });
    expect(await loadPortal(request.token)).toBeNull();
    expect(await approve(request)).toMatchObject({ problem: "gone" });
    expect(await (await getDb()).select().from(projects).where(eq(projects.accountId, sam.id))).toEqual([]);
  });
  it("puts everything in the download, but no secrets", async () => {
    const { token } = await sent(sam, await project(sam));
    const { content } = await A.makeExport(sam);
    expect(content).toContain("Online ordering page");
    expect(content).not.toContain(token);
    expect(content).not.toMatch(/passwordHash|hash|googleId/i);
  });
});

describe("one designer cannot reach another's work", () => {
  it("in any function that takes an id", async () => {
    const id = await project(sam);
    const request = await sent(sam, id);
    const idea = await suggest(id);
    const other = await designer();
    // Nor can an improvement of one project be used in another.
    expect(await R.saveDraft(other, await project(other), null, requestForm, idea)).toMatchObject({ problem: "locked" });
    const no = { ok: false };
    expect(await P.loadProject(other, id, "UTC")).toBeNull();
    expect((await P.listProjects(other, "UTC")).open.map((p) => p.id)).not.toContain(id);
    for (const attempt of [
      P.editProject(other, id, projectForm), P.closeProject(other, id), P.chooseActive(other, id), R.saveDraft(other, id, null, requestForm), R.saveDraft(other, id, request.id, requestForm),
      R.sendRequest(other, request.id, "link"), R.sendAgain(other, request.id, "evil@x.example"), R.withdrawRequest(other, request.id), R.reply(other, request.id, "Hi"), R.includeRequest(other, request.id),
      R.saveDraft(other, id, null, requestForm, idea), I.replyToImprovement(other, idea, "Hi"), D.deleteProject(other, id, 9), D.restoreProject(other, id),
    ]) expect(await attempt).toMatchObject(no);
    await R.deleteDraft(other, request.id);
    await R.markSeen(other, request.id);
    await I.markImprovementSeen(other, idea);
    const now = await view(sam, id);
    expect(now.improvements[0]).toMatchObject({ status: "new", reply: null });
    expect(now.requests[0]).toMatchObject({ status: "pending", messages: [] });
    expect(now.project.clientEmail).toBe("nadia@harbor.example");
  });
});

describe("requests and answers", () => {
  it("goes from draft to approved, and keeps what the client saw", async () => {
    const id = await project(sam);
    const request = await sent(sam, id);
    expect((await view(sam, id)).current).toEqual(before);
    const page = (await loadPortalRequest(request.token, request.id))!;
    expect(page.data).toMatchObject({ business: "Alder Studio", request: { status: "pending", change: { before, after: { budget: 3800, deadline: "2027-02-05" } } } });
    expect(JSON.stringify(page.data)).not.toMatch(/hour|rate/i);

    expect(await approve(request)).toEqual({ ok: true });
    const now = await view(sam, id);
    expect(now.current).toEqual({ budget: 3800, deadline: "2027-02-05" });
    expect(now.requests[0]).toMatchObject({ status: "approved", mark: "answer", answer: { by: "Nadia Cole", change: { before } } });
    const subjects = (await mails()).map((m) => m.subject);
    expect(subjects).toContain("You approved: Online ordering page");
    expect(subjects).toContain("Approved: Online ordering page, $800");
    expect(await approve(request)).toMatchObject({ problem: "closed" });
    expect(await R.withdrawRequest(sam, now.requests[0].id)).toMatchObject({ problem: "closed" });
  });
  it("counts only the first of two answers that arrive together", async () => {
    const id = await project(sam);
    const request = await sent(sam, id);
    const results = await Promise.all([approve(request), R.answer(request.token, request.id, { type: "declined", comment: "" }, before), approve(request)]);
    expect(results.filter((r) => r.ok)).toHaveLength(1);
  });
  it("asks again when the budget changed after the page was opened", async () => {
    const id = await project(sam);
    const [one, two] = [await sent(sam, id), await sent(sam, id, "link", { ...requestForm, title: "Second", cost: "200", extraDays: "2" })];
    expect(await approve(one)).toEqual({ ok: true });
    expect(await approve(two)).toMatchObject({ problem: "changed" });
    expect(await approve(two, { budget: 3800, deadline: "2027-02-05" })).toEqual({ ok: true });
    expect((await view(sam, id)).current).toEqual({ budget: 4000, deadline: "2027-02-07" });
  });
  it("keeps the draft when the email cannot be sent", async () => {
    const id = await project(sam);
    const draft = await R.saveDraft(sam, id, null, requestForm);
    if (!draft.ok) throw new Error();
    expect(await R.sendRequest(sam, draft.id, { to: "no-service@harbor.example", message: "" })).toMatchObject({ problem: "notSent" });
    expect((await view(sam, id)).requests[0].status).toBe("draft");
    expect(await R.sendRequest(sam, draft.id, "link")).toEqual({ ok: true });
  });
  it("reports a bounce, and sends to a corrected address", async () => {
    const id = await project(sam);
    const { id: request } = await sent(sam, id, { to: "bounce@harbor.example", message: "Hello" });
    expect((await view(sam, id)).requests[0]).toMatchObject({ mark: "undelivered", delivery: { state: "failed" } });
    expect((await mails(sam.email)).at(-1)!.subject).toBe("Harbor Bakery did not get your request");
    expect(await R.sendAgain(sam, request, "nadia@harbor.example")).toEqual({ ok: true });
    expect((await view(sam, id)).requests[0]).toMatchObject({ mark: null, delivery: { state: "delivered" } });
  });
  it("passes a question and a reply between both sides", async () => {
    const id = await project(sam);
    const { id: request, token } = await sent(sam, id);
    expect(await R.ask(token, request, { name: "Nadia Cole", question: "Does it include payments?" })).toEqual({ ok: true });
    expect((await view(sam, id)).requests[0]).toMatchObject({ status: "pending", mark: "question" });
    expect((await P.listProjects(await fresh(sam), "UTC")).open[0]).toMatchObject({ questions: 1, waiting: 1 });
    expect(await R.reply(sam, request, "Yes")).toEqual({ ok: true });
    expect((await loadPortalRequest(token, request))!.data.request.messages.map((m) => m.from)).toEqual(["client", "designer"]);
    expect((await view(sam, id)).requests[0].mark).toBeNull();
  });
  it("withdraws, and tells the client only if the request was emailed", async () => {
    const id = await project(sam);
    const count = async () => (await mails()).filter((m) => m.subject.startsWith("Withdrawn")).length;
    const start = await count();
    const link = await sent(sam, id, "link");
    await R.withdrawRequest(sam, link.id);
    expect(await count()).toBe(start);
    await R.withdrawRequest(sam, (await sent(sam, id)).id);
    expect(await count()).toBe(start + 1);
    expect((await loadPortalRequest(link.token, link.id))!.data.request.status).toBe("withdrawn");
  });
  it("checks the form again on the server", async () => {
    const id = await project(sam);
    const draft = await R.saveDraft(sam, id, null, { ...requestForm, cost: "-1" });
    if (!draft.ok) throw new Error();
    expect(await R.sendRequest(sam, draft.id, "link")).toMatchObject({ ok: false });
    expect(await R.includeRequest(sam, draft.id)).toMatchObject({ ok: false });
  });
  it("reminds the designer once", async () => {
    const { id } = await sent(sam, await project(sam));
    await (await getDb()).update(requests).set({ sentAt: new Date(Date.now() - 4 * 864e5) }).where(eq(requests.id, id));
    await R.remindDesigners();
    await R.remindDesigners();
    expect((await mails(sam.email)).filter((m) => m.subject === "No answer yet: Online ordering page")).toHaveLength(1);
  });
});

describe("projects and plans", () => {
  it("locks the agreement after the first request, and closes only when nothing waits", async () => {
    const id = await project(sam);
    expect(await P.editProject(sam, id, { ...projectForm, budget: "3100" })).toEqual({ ok: true });
    const { id: request } = await sent(sam, id);
    expect(await P.editProject(sam, id, projectForm)).toMatchObject({ problem: "locked" });
    expect(await P.closeProject(sam, id)).toMatchObject({ problem: "waiting" });
    await R.withdrawRequest(sam, request);
    expect(await P.closeProject(sam, id)).toEqual({ ok: true });
    expect(await R.saveDraft(sam, id, null, requestForm)).toMatchObject({ problem: "locked" });
    expect((await view(sam, id)).project.state).toBe("closed");
  });
  it("holds the free plan to one active project, even with two tries at once", async () => {
    const results = await Promise.all([P.createProject(sam, projectForm), P.createProject(sam, projectForm)]);
    expect(results.map((r) => r.ok).sort()).toEqual([false, true]);
  });
  it("makes other projects read-only when a paid plan ends, but their links still work", async () => {
    const later = new Date(Date.now() + 30 * 864e5);
    await applyBilling(sam, { type: "running", customerId: `c${n}`, subscriptionId: "s", renewsAt: later, endsAt: null, card: "Visa ending 4242" });
    sam = await fresh(sam);
    const [one, two] = [await project(sam), await project(sam)];
    const request = await sent(sam, two);
    await applyBilling(sam, { type: "ended" });
    sam = await fresh(sam);
    expect((await P.listProjects(sam, "UTC")).plan.mustChoose).toBe(true);
    await P.chooseActive(sam, one);
    sam = await fresh(sam);
    expect([(await view(sam, one)).project.state, (await view(sam, two)).project.state]).toEqual(["active", "readonly"]);
    expect(await R.saveDraft(sam, two, null, requestForm)).toMatchObject({ problem: "locked" });
    expect(await approve(request)).toEqual({ ok: true });
    expect(await I.suggest(request.token, { name: "Nadia", text: "One more thing" })).toEqual({ ok: true });
  });
  it("sends one email when a renewal fails, and one when the plan ends", async () => {
    await applyBilling(sam, { type: "running", customerId: `c${n}`, subscriptionId: "s", renewsAt: new Date(), endsAt: null, card: null });
    for (let i = 0; i < 2; i++) await applyBilling(await fresh(sam), { type: "failed", retryAt: null });
    for (let i = 0; i < 2; i++) await applyBilling(await fresh(sam), { type: "ended" });
    const subjects = (await mails(sam.email)).map((m) => m.subject);
    expect(subjects.filter((s) => s === "Your payment did not go through")).toHaveLength(1);
    expect(subjects.filter((s) => s === "You are on the free plan")).toHaveLength(1);
  });
});

describe("the client portal", () => {
  it("works from the moment a project is saved, and sends nothing by itself", async () => {
    const start = (await mails()).length;
    const id = await project(sam);
    expect((await mails()).length).toBe(start);
    const { data } = (await loadPortal(await portalToken(id)))!;
    expect(data).toMatchObject({ project: "Website redesign", business: "Alder Studio", current: before, history: [{ kind: "created" }] });
    expect(await loadPortal("wrong")).toBeNull();
  });
  it("shows the whole history, but never drafts, the rate or the hours", async () => {
    const id = await project(sam);
    await P.editProject(sam, id, { ...projectForm, hourlyRate: "55" }); // The client cannot see this change
    await P.editProject(sam, id, { ...projectForm, budget: "3100" });
    const request = await sent(sam, id);
    const draft = await R.saveDraft(sam, id, null, { ...requestForm, title: "Secret draft" });
    if (!draft.ok) throw new Error();
    await suggest(id);
    await approve(request, { ...before, budget: 3100 });
    const { data } = (await loadPortal(request.token))!;
    expect(data.history.map((h) => h.kind).sort()).toEqual(["changed", "created", "idea", "request"]);
    expect(data).toMatchObject({ original: { budget: 3100 }, current: { budget: 3900 } });
    expect(JSON.stringify(data)).not.toMatch(/hour|rate|draft/i);
    expect(await loadPortalRequest(request.token, draft.id)).toBeNull();
  });
  it("opens a request only through its own project's link", async () => {
    const request = await sent(sam, await project(sam));
    const other = await designer();
    const wrong = await portalToken(await project(other));
    expect(await loadPortalRequest(wrong, request.id)).toBeNull();
    expect(await approve({ token: wrong, id: request.id })).toMatchObject({ problem: "gone" });
    expect(await R.ask(wrong, request.id, { name: "X", question: "Y" })).toMatchObject({ problem: "gone" });
  });
  it("hides the price of a withdrawn request", async () => {
    const request = await sent(sam, await project(sam));
    await R.withdrawRequest(sam, request.id);
    expect((await loadPortalRequest(request.token, request.id))!.data.request).toMatchObject({ status: "withdrawn", price: null, change: null });
  });
});

describe("improvements", () => {
  it("go from sent, to seen, to replied, with one reply", async () => {
    const id = await project(sam), token = await portalToken(id);
    const idea = await suggest(id);
    const client = async () => (await loadPortal(token))!.data.history.find((h) => h.kind === "idea");
    expect((await mails(sam.email)).at(-1)!.subject).toBe("New improvement for Website redesign");
    expect((await P.listProjects(sam, "UTC")).open[0].improvements).toBe(1);
    expect(await client()).toMatchObject({ idea: { status: "sent" } });
    await I.markImprovementSeen(sam, idea);
    expect(await client()).toMatchObject({ idea: { status: "seen" } });
    expect((await view(sam, id)).improvements[0].status).toBe("open");
    expect(await I.replyToImprovement(sam, idea, "Good idea")).toEqual({ ok: true });
    expect(await I.replyToImprovement(sam, idea, "Again")).toMatchObject({ problem: "closed" });
    expect(await client()).toMatchObject({ idea: { status: "replied", reply: { name: "Alder Studio", text: "Good idea" } } });
    expect((await mails("nadia@harbor.example")).at(-1)!.subject).toBe("Alder Studio replied to your improvement");
  });
  it("become one request, and show as one entry", async () => {
    const id = await project(sam), idea = await suggest(id);
    const [a, b] = [await R.saveDraft(sam, id, null, requestForm, idea), await R.saveDraft(sam, id, null, requestForm, idea)];
    if (!a.ok || !b.ok) throw new Error();
    expect(b.id).toBe(a.id);
    const token = await portalToken(id);
    expect((await loadPortal(token))!.data.history.map((h) => h.kind)).toContain("idea"); // A draft stays private
    expect(await R.sendRequest(sam, a.id, { to: "nadia@harbor.example", message: "" })).toEqual({ ok: true });
    expect((await mails("nadia@harbor.example")).at(-1)!.subject).toBe("A price for your improvement: Online ordering page");
    const history = (await loadPortal(token))!.data.history;
    expect(history.map((h) => h.kind)).not.toContain("idea");
    expect(history.find((h) => h.kind === "request")).toMatchObject({ request: { suggested: { text: "Could the menu have photos?" } } });
    expect((await view(sam, id)).improvements[0]).toMatchObject({ status: "pending", requestId: a.id });
  });
  it("can be included at no cost, and the client is told", async () => {
    const id = await project(sam);
    const draft = await R.saveDraft(sam, id, null, { ...requestForm, scope: "in" }, await suggest(id));
    if (!draft.ok) throw new Error();
    expect(await R.includeRequest(sam, draft.id)).toEqual({ ok: true });
    expect((await mails("nadia@harbor.example")).at(-1)!.subject).toBe("Included at no extra cost: Online ordering page");
  });
  it("are free again when their draft is deleted, and stop when the project is closed", async () => {
    const id = await project(sam), idea = await suggest(id);
    await I.markImprovementSeen(sam, idea);
    const draft = await R.saveDraft(sam, id, null, requestForm, idea);
    if (!draft.ok) throw new Error();
    await R.deleteDraft(sam, draft.id);
    expect((await view(sam, id)).improvements[0]).toMatchObject({ status: "open", requestId: null });
    await P.closeProject(sam, id);
    expect(await I.suggest(await portalToken(id), { name: "N", text: "More" })).toMatchObject({ problem: "closed" });
    expect(await I.replyToImprovement(sam, idea, "Late")).toMatchObject({ problem: "closed" });
  });
});

describe("deleting a project", () => {
  it("hides it everywhere, tells a waiting client, and restores it as it was", async () => {
    const id = await project(sam), request = await sent(sam, id);
    expect(await D.deleteProject(sam, id, 0)).toEqual({ ok: true });
    expect(await view(sam, id)).toBeNull();
    for (const load of [loadPortal(request.token), loadPortalFrame(request.token), loadPortalRequest(request.token, request.id)]) expect(await load).toBeNull();
    expect(await approve(request)).toMatchObject({ problem: "gone" });
    expect(await I.suggest(request.token, { name: "N", text: "Hi" })).toMatchObject({ problem: "gone" });
    expect(await R.withdrawRequest(sam, request.id)).toMatchObject({ ok: false });
    const list = await P.listProjects(sam, "UTC");
    expect([list.open.length, list.deleted.length, list.plan.canCreate]).toEqual([0, 1, true]);
    expect(await R.waitingRequests(sam)).toEqual([]);
    expect((await mails("nadia@harbor.example")).at(-1)!.subject).toBe("You no longer need to answer: Online ordering page");

    expect(await D.restoreProject(sam, id)).toEqual({ ok: true, told: true });
    expect((await mails("nadia@harbor.example")).at(-1)!.subject).toBe("Your answer is needed again: Online ordering page");
    expect(await approve(request)).toEqual({ ok: true });
  });
  it("stops when the client wrote after the page was opened", async () => {
    const id = await project(sam);
    await suggest(id);
    const result = await D.deleteProject(sam, id, 0);
    expect(result).toMatchObject({ problem: "wrote", news: { kind: "improvement", name: "Nadia Cole" }, writes: 1 });
    expect(await D.deleteProject(sam, id, 1)).toEqual({ ok: true });
  });
  it("needs room in the plan to restore, except for a closed project", async () => {
    const id = await project(sam);
    await D.deleteProject(sam, id, 0);
    const other = await project(sam);
    expect(await D.restoreProject(sam, id)).toMatchObject({ problem: "limit", active: { id: other } });
    await P.closeProject(sam, other);
    await D.deleteProject(sam, other, 0);
    const third = await project(sam);
    expect(await D.restoreProject(sam, other)).toEqual({ ok: true, told: false });
    expect((await view(sam, third)).project.state).toBe("active");
  });
  it("is final after 30 days", async () => {
    const id = await project(sam);
    await D.deleteProject(sam, id, 0);
    const back = async (days: number) => (await getDb()).update(projects).set({ deletedAt: new Date(Date.now() - days * 864e5) }).where(eq(projects.id, id));
    await back(31);
    expect(await D.restoreProject(sam, id)).toMatchObject({ problem: "gone" });
    expect((await P.listProjects(sam, "UTC")).deleted).toEqual([]);
    await A.clearOld();
    await back(32);
    await A.clearOld();
    expect(await (await getDb()).select().from(projects).where(eq(projects.id, id))).toEqual([]);
  });
});
