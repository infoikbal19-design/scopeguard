import type { Change, Currency, DateText, Price, Totals } from "./types";

/** Rounds to whole cents, so that 0.1 + 0.2 stays 0.3. */
export const toCents = (n: number) => Math.round(n * 100) / 100;

/** Adds calendar days in UTC, so that no time zone can move the date. */
export function addDays(date: DateText, days: number): DateText {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

export const daysBetween = (from: DateText, to: DateText) => Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);

export const suggestedCost = (hours: number, hourlyRate: number) => toCents(hours * hourlyRate);

type Agreed = { agreedBudget: number; agreedDeadline: DateText };

export const agreedTotals = (project: Agreed): Totals => ({ budget: project.agreedBudget, deadline: project.agreedDeadline });

/** Agreed totals plus every approved request of this project. Pending ones never count. */
export function currentTotals(project: Agreed, requests: (Price & { status: string })[]): Totals {
  return requests.filter((r) => r.status === "approved").reduce((totals, r) => addPrice(totals, r), agreedTotals(project));
}

const addPrice = (totals: Totals, { cost, extraDays }: Price): Totals => ({ budget: toCents(totals.budget + cost), deadline: addDays(totals.deadline, extraDays) });

/** What the totals would become if this price were approved. */
export const previewChange = (before: Totals, price: Price, currency: Currency): Change => ({ before, after: addPrice(before, price), currency });

export const sameTotals = (a: Totals, b: Totals) => a.budget === b.budget && a.deadline === b.deadline;

/** The agreement bar: what was agreed, and the piece that was added or refused. The figures beside it are exact.
    A deadline has no length of its own, so the agreed part always counts as 60 days. */
export type BarParts = { agreed: number; piece: number };
const AGREED_DAYS = 60;
export const budgetBar = (from: number, to: number): BarParts => ({ agreed: Math.min(from, to), piece: Math.abs(to - from) });
export const deadlineBar = (from: DateText, to: DateText): BarParts => ({ agreed: AGREED_DAYS, piece: Math.abs(daysBetween(from, to)) });
