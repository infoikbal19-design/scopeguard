import type { Change, ChangeRequest, DateText, Status } from "./types";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** $4,280, or $52.50. Cents are shown only when they are not zero. */
export const money = (n: number) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });

const parts = (date: DateText) => date.split("-").map(Number);

/** 2 Feb 2027 */
export function shortDate(date: DateText) {
  const [y, m, d] = parts(date);
  return `${d} ${MONTHS[m - 1].slice(0, 3)} ${y}`;
}

/** 2 February 2027 */
export function longDate(date: DateText) {
  const [y, m, d] = parts(date);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** "2 February to 9 February 2027". The first year is dropped if both match. */
function dateRange(from: DateText, to: DateText) {
  const sameYear = from.slice(0, 4) === to.slice(0, 4);
  return `${sameYear ? longDate(from).slice(0, -5) : longDate(from)} to ${longDate(to)}`;
}

export const extraDays = (n: number) => (n === 0 ? "no extra days" : `${n} extra ${n === 1 ? "day" : "days"}`);
export const hoursText = (n: number) => `${n.toLocaleString("en-US")} ${n === 1 ? "hour" : "hours"}`;
export const priceLine = (r: Pick<ChangeRequest, "cost" | "extraDays">) => `${money(r.cost)}, ${extraDays(r.extraDays)}`;

export const STATUS_LABEL: Record<Status, string> = {
  included: "Included",
  pending: "Pending client",
  approved: "Approved",
  declined: "Declined",
  withdrawn: "Withdrawn",
};

type Price = { cost: number; extraDays: number };

/** The change as one sentence, while the client is still deciding. */
export function waitingSentence({ before, after }: Change, { cost, extraDays: days }: Price) {
  const stays = `deadline stays ${longDate(before.deadline)}`;
  const moves = `deadline moves from ${dateRange(before.deadline, after.deadline)}`;
  if (cost === 0) {
    return `This is extra work, and there is no charge. The budget stays at ${money(before.budget)}, and the ${days ? moves : stays}.`;
  }
  const budget = `If you approve, the budget goes from ${money(before.budget)} to ${money(after.budget)}`;
  return days ? `${budget}, and the ${moves}.` : `${budget}. The ${stays}.`;
}

export function approvedSentence({ before, after }: Change, { cost, extraDays: days }: Price) {
  const stayed = `deadline stayed at ${longDate(before.deadline)}`;
  const moved = `deadline moved from ${dateRange(before.deadline, after.deadline)}`;
  if (cost === 0) return `There was no charge. The budget stayed at ${money(before.budget)}, and the ${days ? moved : stayed}.`;
  const budget = `The budget went from ${money(before.budget)} to ${money(after.budget)}`;
  return days ? `${budget}, and the ${moved}.` : `${budget}. The ${stayed}.`;
}

export function declinedSentence({ before }: Change, { cost, extraDays: days }: Price) {
  const asked = [cost > 0 && money(cost), days > 0 && extraDays(days)].filter(Boolean).join(" and ") || "extra work";
  const verb = days > 1 || (cost > 0 && days > 0) ? "were" : "was";
  return `The ${asked} ${verb} declined. The budget stayed at ${money(before.budget)}, and the deadline stayed at ${longDate(before.deadline)}.`;
}

/** Shown to the client straight after they approve. */
export function approvedResult({ after }: Change, { cost, extraDays: days }: Price) {
  const deadline = days ? `the new deadline is ${longDate(after.deadline)}` : `the deadline stays ${longDate(after.deadline)}`;
  return cost === 0
    ? `There is no charge. The budget stays at ${money(after.budget)} and ${deadline}.`
    : `The new budget is ${money(after.budget)} and ${deadline}.`;
}

/** Shown to the designer on an approved request. */
export function approvedForDesigner({ after }: Change, { cost, extraDays: days }: Price) {
  const budget = cost === 0 ? `There was no charge. The budget stayed at ${money(after.budget)}` : `The budget went to ${money(after.budget)}`;
  if (cost === 0) return `${budget} and the deadline ${days ? "went to" : "stayed at"} ${longDate(after.deadline)}.`;
  return days ? `${budget} and the deadline to ${longDate(after.deadline)}.` : `${budget} and the deadline stayed at ${longDate(after.deadline)}.`;
}
