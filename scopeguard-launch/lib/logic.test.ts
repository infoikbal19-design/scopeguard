import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SCENE_NAMES } from "@/components/art";
import { addDays, currentTotals, previewChange, suggestedCost } from "./calculations";
import { pictureName, PICTURES } from "./pictures";
import { planUse } from "./plans";
import { approvedForDesigner, compareRequest, currencySign, longDateTime, money, priceLine, priceSummary, shortDate, threadTime } from "./text";
import { COLORS, TEXT } from "./tokens";
import { EMPTY_PROJECT, EMPTY_REQUEST, isDate, isEmail, parseCost, parseHours, parseWhole, priceOf, readForm, validateApprove, validateDecline, validateNewPassword, validateProject, validateQuestion, validateRequest, validateSend, validateSignup, type RequestForm } from "./validation";

const website = { agreedBudget: 3000, agreedDeadline: "2027-01-29" };
const language = { cost: 480, extraDays: 4 }, ordering = { cost: 800, extraDays: 7 };

describe("totals from the PRD", () => {
  const totals = (status: string) => currentTotals(website, [{ ...language, status: "approved" }, { ...ordering, status }]);
  it("counts approved requests only", () => {
    expect(totals("approved")).toEqual({ budget: 4280, deadline: "2027-02-09" });
    for (const status of ["pending", "declined", "withdrawn", "draft"]) expect(totals(status)).toEqual({ budget: 3480, deadline: "2027-02-02" });
  });
  it("adds money and dates safely", () => {
    expect(currentTotals({ agreedBudget: 0.1, agreedDeadline: "2028-02-28" }, [{ cost: 0.2, extraDays: 1, status: "approved" }])).toEqual({ budget: 0.3, deadline: "2028-02-29" });
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect([suggestedCost(20, 40), suggestedCost(1.5, 35)]).toEqual([800, 52.5]);
  });
});

describe("wording", () => {
  const say = (state: "waiting" | "approved" | "declined", cost: number, extraDays: number) => compareRequest(state, previewChange({ budget: 3480, deadline: "2027-02-02" }, { cost, extraDays }, "USD"), { cost, extraDays });
  it("matches the design", () => {
    expect(say("waiting", 800, 7).sentence).toBe("If you approve, the budget goes from $3,480 to $4,280, and the deadline moves from 2 February to 9 February 2027.");
    expect(say("waiting", 800, 0).sentence).toBe("If you approve, the budget goes from $3,480 to $4,280. The deadline stays 2 February 2027.");
    expect(say("waiting", 0, 7).sentence).toBe("This is extra work, and there is no charge. The budget stays at $3,480, and the deadline moves from 2 February to 9 February 2027.");
    expect(say("approved", 800, 7).sentence).toBe("The budget went from $3,480 to $4,280, and the deadline moved from 2 February to 9 February 2027.");
    expect(say("approved", 0, 7).sentence).toBe("This is extra work, and there was no charge. The budget stayed at $3,480, and the deadline moved from 2 February to 9 February 2027.");
    expect(say("declined", 800, 7).sentence).toBe("The $800 and 7 extra days were declined. The budget stayed at $3,480, and the deadline stayed at 2 February 2027.");
    expect(say("declined", 800, 0).sentence).toContain("The $800 was declined.");
    expect(say("declined", 800, 7).rows.map((r) => [r.before, r.after])).toEqual([["$4,280", "$3,480"], ["9 Feb 2027", "2 Feb 2027"]]);
    expect(approvedForDesigner(previewChange({ budget: 3480, deadline: "2027-02-02" }, ordering, "USD"), ordering)).toBe("The budget went to $4,280 and the deadline to 9 February 2027.");
  });
  it("formats money and time", () => {
    expect([money(4280, "USD"), money(52.5, "EUR"), money(0, "GBP"), money(3000, "BDT"), currencySign("USD"), currencySign("CHF")]).toEqual(["$4,280", "€52.50", "£0", "BDT 3,000", "$", "CHF"]);
    expect([shortDate("2027-02-02"), longDateTime("2026-12-30T11:20"), threadTime("2026-12-30T09:15")]).toEqual(["2 Feb 2027", "30 December 2026 at 11:20", "30 Dec, 09:15"]);
    expect([priceLine({ cost: 40, extraDays: 1 }, "USD"), priceSummary({ cost: 0, extraDays: 7 }, "USD")]).toEqual(["$40, 1 extra day", "No charge, and 7 extra days"]);
  });
});

describe("form rules", () => {
  const good: RequestForm = { ...EMPTY_REQUEST, clientMessage: "Hi", title: "Page", receivedOn: "2026-12-29", scope: "out", reason: "Extra", hours: "20", extraDays: "7", cost: "800" };
  const wrong = (change: Partial<RequestForm>) => Object.keys(validateRequest("2026-12-29")({ ...good, ...change }));
  it("request", () => {
    expect(wrong({})).toEqual([]);
    expect([wrong({ title: " ab " }), wrong({ title: "x".repeat(80) }), wrong({ title: "x".repeat(81) })]).toEqual([["title"], [], ["title"]]);
    expect([wrong({ receivedOn: "2026-12-30" }), wrong({ receivedOn: "" }), wrong({ receivedOn: "2026-02-31" })]).toEqual([["receivedOn"], ["receivedOn"], ["receivedOn"]]);
    expect(wrong({ hours: "0", extraDays: "1.5", cost: "-50" })).toEqual(["hours", "extraDays", "cost"]);
    expect([wrong({ cost: "0", extraDays: "0" }), wrong({ scope: "in", hours: "", extraDays: "", cost: "" })]).toEqual([[], []]);
    expect(wrong({ scope: null, clientMessage: " ", reason: "" })).toEqual(["clientMessage", "scope", "reason"]);
    expect([priceOf(good), priceOf({ ...good, scope: "in" }), priceOf({ ...good, hours: "" })]).toEqual([{ hours: 20, cost: 800, extraDays: 7 }, null, null]);
  });
  it("project", () => {
    expect(Object.keys(validateProject("USD")(EMPTY_PROJECT))).toEqual(["name", "client", "clientEmail", "budget", "deadline", "hourlyRate", "deliverables", "revisions"]);
    expect(validateProject("USD")({ ...EMPTY_PROJECT, name: "A", client: "B", clientEmail: "b@c.example", budget: "3,000", deadline: "2027-01-29", hourlyRate: "40", deliverables: ["  ", "Home"], revisions: "0" })).toEqual({});
  });
  it("the rest", () => {
    expect(Object.keys(validateSignup({ email: "sam@alderstudio", password: "short", terms: false }))).toEqual(["email", "password", "terms"]);
    expect(validateNewPassword({ password: "long enough", repeat: "other" }).repeat).toBe("The two passwords do not match.");
    expect(validateApprove({ name: "  " }).name).toBe("Add your name to approve this request.");
    expect(validateApprove({ name: "x".repeat(81) }).name).toBe("Shorten your name to 80 characters or fewer.");
    expect([validateDecline({ comment: "" }), validateDecline({ comment: "x".repeat(501) }).comment]).toEqual([{}, "Shorten your comment to 500 characters or fewer."]);
    expect(Object.keys(validateQuestion({ name: "", question: "" }))).toEqual(["name", "question"]);
    expect(validateSend({ to: "a@b.co", message: "" })).toEqual({});
    expect(["a@b.co", "a b@c.co", "a@b", "a@b.co\nBcc: x@y.co", "\"x\"@y.co"].map(isEmail)).toEqual([true, false, false, false, false]);
    expect([parseCost("1,200"), parseCost("52.505"), parseCost("abc"), parseWhole(""), parseHours("1.5"), isDate("2027-13-01")]).toEqual([1200, 52.51, null, null, 1.5, false]);
  });
  it("refuses fields of the wrong type", () => {
    expect(readForm({ comment: "a", extra: 1 }, { comment: "" })).toEqual({ comment: "a" });
    for (const bad of [null, "x", { comment: { $ne: 1 } }, { comment: "x".repeat(20_001) }]) expect(() => readForm(bad, { comment: "" })).toThrow();
  });
});

describe("plans", () => {
  const offer = { price: null, limit: 10 };
  const use = (plan: "free" | "paid", activeProjectId: string | null, ids: string[]) => { const u = planUse({ plan, activeProjectId }, ids, offer); return [u.canCreate, u.mustChoose, ids.filter(u.isReadOnly)]; };
  it("free, over the limit, and paid", () => {
    expect(use("free", null, [])).toEqual([true, false, []]);
    expect(use("free", null, ["a"])).toEqual([false, false, []]);
    expect(use("free", null, ["a", "b"])).toEqual([false, true, ["a", "b"]]);
    expect(use("free", "a", ["a", "b"])).toEqual([false, false, ["b"]]);
    expect(use("free", "gone", ["b"])).toEqual([false, false, []]);
    expect(use("paid", "a", ["a", "b"])).toEqual([true, false, []]);
  });
});

it("email and PDF tokens match the screen's", () => {
  const css = readFileSync("app/globals.css", "utf8");
  const value = (name: string): string => { const v = css.match(new RegExp(`--color-${name}: ([^;]+);`))![1]; const other = v.match(/var\(--color-(.+)\)/); return other ? value(other[1]) : v; };
  for (const [name, hex] of Object.entries(COLORS)) expect([name, value(name)]).toEqual([name, hex]);
  for (const [name, [size, height]] of Object.entries(TEXT)) expect(css).toMatch(new RegExp(`--text-${name}: ${size / 16}rem;\\s+--text-${name}--line-height: ${height / 16}rem;`));
});

it("every drawing is saved as a picture for emails and the PDF", () => {
  const files = ["logo", "designer", ...SCENE_NAMES.flatMap((name) => [pictureName(name, "brand"), pictureName(name, "blush")])];
  expect(files.filter((name) => !existsSync(`${PICTURES}/${name}.png`))).toEqual([]);
});
