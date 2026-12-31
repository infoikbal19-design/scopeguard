import { beforeEach, describe, expect, it, vi } from "vitest";
import { currentTotals } from "./calculations";
import { STORAGE_KEY, answerRequest, createRequest, readSaved, resetDemo, withdrawRequest, type NewRequest } from "./store";

let saved: Map<string, string>;
let broken = false;
beforeEach(() => {
  saved = new Map();
  broken = false;
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => saved.get(k) ?? null,
    setItem: (k: string, v: string) => { if (broken) throw new Error("full"); saved.set(k, v); },
    removeItem: (k: string) => void saved.delete(k),
  });
});

const totals = () => { const d = readSaved(); return currentTotals(d.projects[0], d.requests); };
const start = { budget: 3480, deadline: "2027-02-02" };
const input: NewRequest = { projectId: "website-redesign", title: "Blog page", clientMessage: "A blog?", receivedOn: "2026-12-29", scope: "out", reason: "Not listed", hours: 5, cost: 200, extraDays: 2 };

describe("saved data", () => {
  it("loads samples when missing, and says so when damaged", () => {
    expect(readSaved()).toMatchObject({ unreadable: false });
    for (const bad of ["x", "null", "[]", '{"projects":[{}],"requests":[]}']) {
      saved.set(STORAGE_KEY, bad);
      expect(readSaved().unreadable).toBe(true);
      expect(readSaved().projects).toHaveLength(3);
    }
  });
  it("keeps an empty project list", () => {
    saved.set(STORAGE_KEY, '{"projects":[],"requests":[]}');
    expect(readSaved()).toEqual({ projects: [], requests: [], unreadable: false });
  });
});

describe("the full flow", () => {
  it("creates, approves and updates the totals", () => {
    const r = createRequest(input)!;
    expect(readSaved().requests[0]).toMatchObject({ id: r.id, status: "pending", isRevision: false });
    expect(totals()).toEqual(start);
    expect(answerRequest(r.id, { type: "approve", name: " Ana " }, start)).toBe("saved");
    expect(totals()).toEqual({ budget: 3680, deadline: "2027-02-04" });
    expect(readSaved().requests[0]).toMatchObject({ answeredBy: "Ana", budgetBefore: 3480, budgetAfter: 3680, deadlineAfter: "2027-02-04" });
  });
  it("records nothing if the totals changed, then approves the new ones", () => {
    const r = createRequest(input)!;
    answerRequest(r.id, { type: "approve", name: "Ana" }, start);
    const yes = { type: "approve", name: "Nadia" } as const;
    expect(answerRequest("online-ordering", yes, start)).toBe("changed");
    expect(totals()).toEqual({ budget: 3680, deadline: "2027-02-04" });
    expect(answerRequest("online-ordering", yes, totals())).toBe("saved");
    expect(totals()).toEqual({ budget: 4480, deadline: "2027-02-11" });
  });
  it("answers once, and an answered request cannot be withdrawn", () => {
    expect(answerRequest("online-ordering", { type: "decline", comment: " " }, start)).toBe("saved");
    expect(readSaved().requests[0]).toMatchObject({ status: "declined", answeredBy: null, clientComment: null });
    expect(answerRequest("online-ordering", { type: "approve", name: "A" }, start)).toBe("closed");
    expect(withdrawRequest("online-ordering")).toBe("closed");
    expect(totals()).toEqual(start);
  });
  it("a withdrawn request cannot be answered", () => {
    expect(withdrawRequest("online-ordering")).toBe("saved");
    expect(answerRequest("online-ordering", { type: "approve", name: "A" }, start)).toBe("closed");
  });
  it("included requests carry no price", () => {
    createRequest({ ...input, scope: "in" });
    expect(readSaved().requests[0]).toMatchObject({ status: "included", cost: 0, extraDays: 0, hours: null, sentOn: null });
    expect(totals()).toEqual(start);
  });
  it("a failed save changes nothing", () => {
    broken = true;
    expect(createRequest(input)).toBeNull();
    expect(answerRequest("online-ordering", { type: "approve", name: "A" }, start)).toBe("failed");
    expect(withdrawRequest("online-ordering")).toBe("failed");
    broken = false;
    expect(readSaved().requests).toHaveLength(4);
    expect(answerRequest("online-ordering", { type: "approve", name: "A" }, start)).toBe("saved");
    resetDemo();
    expect(totals()).toEqual(start);
  });
});
