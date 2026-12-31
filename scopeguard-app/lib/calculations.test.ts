import { describe, expect, it } from "vitest";
import { addDays, changeFor, currentTotals, pendingCount, previewChange, suggestedCost, today } from "./calculations";
import { sampleData } from "./sample-data";
import { approvedResult, approvedSentence, declinedSentence, money, priceLine, shortDate, waitingSentence } from "./text";
import { parseCost, parseDays, parseHours, validateComment, validateName, validateRequest, type RequestForm } from "./validation";

const data = sampleData();
const [website, brand, mobile] = data.projects;
const byId = (id: string) => data.requests.find((r) => r.id === id)!;
const with_ = (change: object) => data.requests.map((r) => (r.id === "online-ordering" ? { ...r, ...change } : r));

describe("sample totals from the PRD", () => {
  it("on load", () => {
    expect(currentTotals(website, data.requests)).toEqual({ budget: 3480, deadline: "2027-02-02" });
    expect(currentTotals(brand, data.requests)).toEqual({ budget: 1800, deadline: "2027-02-12" });
    expect(currentTotals(mobile, data.requests)).toEqual({ budget: 5000, deadline: "2027-03-05" });
    expect(pendingCount(website.id, data.requests)).toBe(1);
    expect(pendingCount(brand.id, data.requests)).toBe(0);
  });
  it("after the pending request is approved, declined or withdrawn", () => {
    expect(currentTotals(website, with_({ status: "approved" }))).toEqual({ budget: 4280, deadline: "2027-02-09" });
    expect(currentTotals(website, with_({ status: "declined" }))).toEqual({ budget: 3480, deadline: "2027-02-02" });
    expect(currentTotals(website, with_({ status: "withdrawn" }))).toEqual({ budget: 3480, deadline: "2027-02-02" });
  });
  it("with no charge, or no extra days", () => {
    expect(currentTotals(website, with_({ status: "approved", cost: 0 }))).toEqual({ budget: 3480, deadline: "2027-02-09" });
    expect(currentTotals(website, with_({ status: "approved", extraDays: 0 }))).toEqual({ budget: 4280, deadline: "2027-02-02" });
  });
  it("suggested costs", () => {
    expect(suggestedCost(20, website.hourlyRate)).toBe(800);
    expect(suggestedCost(12, website.hourlyRate)).toBe(480);
    expect(suggestedCost(8, brand.hourlyRate)).toBe(280);
    expect(suggestedCost(1.5, brand.hourlyRate)).toBe(52.5);
  });
  it("answered requests keep the totals the client saw", () => {
    const later = { budget: 9999, deadline: "2028-01-01" };
    expect(changeFor(byId("second-language"), later)).toEqual({ before: { budget: 3000, deadline: "2027-01-29" }, after: { budget: 3480, deadline: "2027-02-02" } });
    expect(changeFor(byId("merchandise-mock-ups"), later).after).toEqual({ budget: 2080, deadline: "2027-02-14" });
    expect(changeFor(byId("online-ordering"), later).before).toEqual(later);
  });
});

describe("dates and money", () => {
  it("adds calendar days across months, years and leap days", () => {
    expect(addDays("2027-01-29", 4)).toBe("2027-02-02");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
    expect(today(new Date(2027, 0, 5, 23, 59))).toBe("2027-01-05");
  });
  it("formats", () => {
    expect([money(4280), money(52.5), money(0)]).toEqual(["$4,280", "$52.50", "$0"]);
    expect(shortDate("2027-02-02")).toBe("2 Feb 2027");
    expect(priceLine({ cost: 0, extraDays: 0 })).toBe("$0, no extra days");
    expect(priceLine({ cost: 40, extraDays: 1 })).toBe("$40, 1 extra day");
  });
});

describe("sentences match the design", () => {
  const before = { budget: 3480, deadline: "2027-02-02" };
  const say = (f: typeof waitingSentence, cost: number, days: number) => f(previewChange(before, cost, days), { cost, extraDays: days });
  it("waiting", () => {
    expect(say(waitingSentence, 800, 7)).toBe("If you approve, the budget goes from $3,480 to $4,280, and the deadline moves from 2 February to 9 February 2027.");
    expect(say(waitingSentence, 800, 0)).toBe("If you approve, the budget goes from $3,480 to $4,280. The deadline stays 2 February 2027.");
    expect(say(waitingSentence, 0, 7)).toBe("This is extra work, and there is no charge. The budget stays at $3,480, and the deadline moves from 2 February to 9 February 2027.");
  });
  it("answered", () => {
    expect(say(approvedSentence, 800, 7)).toBe("The budget went from $3,480 to $4,280, and the deadline moved from 2 February to 9 February 2027.");
    expect(say(approvedSentence, 0, 7)).toBe("There was no charge. The budget stayed at $3,480, and the deadline moved from 2 February to 9 February 2027.");
    expect(say(declinedSentence, 800, 7)).toBe("The $800 and 7 extra days were declined. The budget stayed at $3,480, and the deadline stayed at 2 February 2027.");
    expect(say(declinedSentence, 800, 0)).toContain("The $800 was declined.");
    expect(say(approvedResult, 800, 7)).toBe("The new budget is $4,280 and the new deadline is 9 February 2027.");
    expect(say(approvedResult, 0, 7)).toBe("There is no charge. The budget stays at $3,480 and the new deadline is 9 February 2027.");
  });
});

describe("validation", () => {
  const good: RequestForm = { clientMessage: "Hi", title: "Page", receivedOn: "2026-12-29", scope: "out", reason: "Extra", hours: "20", extraDays: "7", cost: "800" };
  const check = (change: Partial<RequestForm>) => Object.keys(validateRequest({ ...good, ...change }, "2026-12-29"));
  it("request form", () => {
    expect(check({})).toEqual([]);
    expect(check({ title: " ab " })).toEqual(["title"]);
    expect(check({ title: "x".repeat(80) })).toEqual([]);
    expect(check({ title: "x".repeat(81) })).toEqual(["title"]);
    expect(check({ receivedOn: "2026-12-30" })).toEqual(["receivedOn"]);
    expect(check({ receivedOn: "" })).toEqual(["receivedOn"]);
    expect(check({ hours: "0", extraDays: "1.5", cost: "-50" })).toEqual(["hours", "extraDays", "cost"]);
    expect(check({ cost: "0", extraDays: "0" })).toEqual([]);
    expect(check({ scope: "in", hours: "", extraDays: "", cost: "" })).toEqual([]);
    expect(check({ scope: null, clientMessage: " ", reason: "" })).toEqual(["clientMessage", "scope", "reason"]);
  });
  it("reads numbers", () => {
    expect([parseCost("1,200"), parseCost("52.505"), parseCost("abc"), parseDays("7"), parseDays(""), parseHours("1.5")]).toEqual([1200, 52.51, null, 7, null, 1.5]);
  });
  it("name and comment", () => {
    expect(validateName("   ")).toBe("Type your name to approve.");
    expect(validateName("x".repeat(80))).toBeNull();
    expect(validateName("x".repeat(81))).toContain("80 characters");
    expect(validateComment("x".repeat(500))).toBeNull();
    expect(validateComment("x".repeat(501))).toContain("500 characters");
  });
});
