import { agreedTotals, budgetBar, daysBetween, deadlineBar, toCents, type BarParts } from "./calculations";
import type { Agreement, Change, Currency, DateText, Improvement, LocalTime, Mark, Price, Status, Totals } from "./types";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** The first is the default. All of them use two decimals. */
export const CURRENCIES: Record<Currency, string> = {
  USD: "US dollar", EUR: "Euro", GBP: "British pound", AUD: "Australian dollar", BDT: "Bangladeshi taka", CAD: "Canadian dollar",
  CHF: "Swiss franc", INR: "Indian rupee", NZD: "New Zealand dollar", SGD: "Singapore dollar",
};

/** $4,280, or $52.50. Cents are shown only when they are not zero. */
export const money = (n: number, currency: Currency) =>
  n.toLocaleString("en-US", { style: "currency", currency, minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }).replace(/\u00a0/g, " ");

/** What stands in front of a money field, such as $ or CHF. */
export const currencySign = (currency: Currency) => money(0, currency).replace(/[\d\s]/g, "");

export const plural = (n: number, one: string, many = `${one}s`) => `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;

const parts = (date: DateText | LocalTime) => date.slice(0, 10).split("-").map(Number);
const time = (at: LocalTime) => at.slice(11, 16);

/** 2 Feb 2027 */
export function shortDate(date: DateText | LocalTime) {
  const [y, m, d] = parts(date);
  return `${d} ${MONTHS[m - 1].slice(0, 3)} ${y}`;
}
/** 2 February 2027 */
export function longDate(date: DateText | LocalTime) {
  const [y, m, d] = parts(date);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
/** 29 Dec 2026 at 14:32 */
export const shortDateTime = (at: LocalTime) => `${shortDate(at)} at ${time(at)}`;
/** 30 December 2026 at 11:20 */
export const longDateTime = (at: LocalTime) => `${longDate(at)} at ${time(at)}`;
/** 30 Dec, 09:15 */
export const threadTime = (at: LocalTime) => `${shortDate(at).slice(0, -5)}, ${time(at)}`;
export { time as clockTime };

/** "2 February to 9 February 2027". The first year is dropped if both match. */
function dateRange(from: DateText, to: DateText) {
  const sameYear = from.slice(0, 4) === to.slice(0, 4);
  return `${sameYear ? longDate(from).slice(0, -5) : longDate(from)} to ${longDate(to)}`;
}

export const extraDaysText = (n: number) => (n === 0 ? "no extra days" : plural(n, "extra day"));
export const hoursText = (n: number) => plural(n, "hour");
export const priceLine = (p: Price, currency: Currency) => `${money(p.cost, currency)}, ${extraDaysText(p.extraDays)}`;
/** "$800 more and 7 extra days", or "No charge, and 7 extra days" */
export const priceSummary = (p: Price, currency: Currency) => `${p.cost ? `${money(p.cost, currency)} more and` : "No charge, and"} ${extraDaysText(p.extraDays)}`;
export const quote = (s: string) => `“${s}”`;
/** Joins sentences and skips empty ones. */
export const sentences = (...s: (string | false | null | undefined)[]) => s.filter(Boolean).join(" ");

/** Everything that gets a badge. An improvement has its own words until a request answers it, and the client reads some of them from the other side. */
export type BadgeKind = Status | Mark | Improvement["status"] | "sent" | "seen" | "toAnswer" | "agreement" | "closed" | "readonly";
export const BADGE_LABEL: Record<BadgeKind, string> = {
  draft: "Draft", included: "Included", pending: "Pending client", approved: "Approved", declined: "Declined", withdrawn: "Withdrawn",
  question: "New question", answer: "New answer", undelivered: "Not delivered",
  new: "New", open: "Not answered", replied: "Replied",
  sent: "Sent", seen: "Seen", toAnswer: "Needs your answer", agreement: "Agreement", closed: "Closed", readonly: "Read-only",
};

/** The change as one sentence, while the client is still deciding. */
export function waitingSentence({ before, after, currency }: Change, { cost, extraDays: days }: Price) {
  const stays = `deadline stays ${longDate(before.deadline)}`;
  const moves = `deadline moves from ${dateRange(before.deadline, after.deadline)}`;
  if (cost === 0) return `This is extra work, and there is no charge. The budget stays at ${money(before.budget, currency)}, and the ${days ? moves : stays}.`;
  const budget = `If you approve, the budget goes from ${money(before.budget, currency)} to ${money(after.budget, currency)}`;
  return days ? `${budget}, and the ${moves}.` : `${budget}. The ${stays}.`;
}

export function approvedSentence({ before, after, currency }: Change, { cost, extraDays: days }: Price) {
  const stayed = `deadline stayed at ${longDate(before.deadline)}`;
  const moved = `deadline moved from ${dateRange(before.deadline, after.deadline)}`;
  if (cost === 0) return `This is extra work, and there was no charge. The budget stayed at ${money(before.budget, currency)}, and the ${days ? moved : stayed}.`;
  const budget = `The budget went from ${money(before.budget, currency)} to ${money(after.budget, currency)}`;
  return days ? `${budget}, and the ${moved}.` : `${budget}. The ${stayed}.`;
}

export function declinedSentence({ before, currency }: Change, { cost, extraDays: days }: Price) {
  const asked = [cost > 0 && money(cost, currency), days > 0 && extraDaysText(days)].filter(Boolean).join(" and ") || "extra work";
  const verb = days > 1 || (cost > 0 && days > 0) ? "were" : "was";
  return `The ${asked} ${verb} declined. The budget stayed at ${money(before.budget, currency)}, and the deadline stayed at ${longDate(before.deadline)}.`;
}

/** Shown to the designer on an approved request. */
export function approvedForDesigner({ after, currency }: Change, { cost, extraDays: days }: Price) {
  if (cost === 0) return `There was no charge. The budget stayed at ${money(after.budget, currency)} and the deadline ${days ? "went to" : "stayed at"} ${longDate(after.deadline)}.`;
  const budget = `The budget went to ${money(after.budget, currency)}`;
  return days ? `${budget} and the deadline to ${longDate(after.deadline)}.` : `${budget} and the deadline stayed at ${longDate(after.deadline)}.`;
}

export type CompareState = "waiting" | "approved" | "declined";
/** `piece` is the added part of the bar: asked for, agreed, or refused. */
export type Comparison = { labels: [string, string]; piece: "asked" | "agreed" | "refused"; rows: { name: string; note: string; before: string; after: string; changed: boolean; bar: BarParts }[] };

export function compareTotals(labels: [string, string], before: Totals, after: Totals, notes: [string, string], currency: Currency, piece: Comparison["piece"] = "agreed"): Comparison {
  const rows = [
    { name: "Budget", note: notes[0], before: money(before.budget, currency), after: money(after.budget, currency), bar: budgetBar(before.budget, after.budget) },
    { name: "Deadline", note: notes[1], before: shortDate(before.deadline), after: shortDate(after.deadline), bar: deadlineBar(before.deadline, after.deadline) },
  ];
  return { labels, piece, rows: rows.map((row) => ({ ...row, changed: row.bar.piece > 0 })) };
}

/** Labels, values and sentence for one request. The screens, the emails and the client's page all use this. */
export function compareRequest(state: CompareState, change: Change, price: Price): Comparison & { sentence: string } {
  const { before, after, currency } = change;
  if (state === "declined") {
    return { ...compareTotals(["Asked for", "Stayed at"], after, before, ["No change", "No change"], currency, "refused"), sentence: declinedSentence(change, price) };
  }
  const notes: [string, string] = [price.cost === 0 ? "No charge" : `${money(price.cost, currency)} more`, price.extraDays === 0 ? "No change" : extraDaysText(price.extraDays)];
  return state === "waiting"
    ? { ...compareTotals(["Now", "If approved"], before, after, notes, currency, "asked"), sentence: waitingSentence(change, price) }
    : { ...compareTotals(["Before", "After approval"], before, after, notes, currency), sentence: approvedSentence(change, price) };
}

/** The agreement next to the current totals, or the final ones. */
export function compareProject(project: { agreedBudget: number; agreedDeadline: DateText; currency: Currency }, now: Totals, last = "Current") {
  const before = agreedTotals(project);
  const added = toCents(now.budget - before.budget);
  const days = daysBetween(before.deadline, now.deadline);
  return compareTotals(["Original", last], before, now, [added ? `${money(added, project.currency)} added` : "No change", days ? `${plural(days, "day")} added` : "No change"], project.currency);
}

/** Revision rounds are kept as a number, and read as one more line of the agreement. */
export const includedLines = (a: Agreement) => [...a.deliverables, ...(a.revisionLimit ? [`${plural(a.revisionLimit, "round")} of revisions`] : [])];
