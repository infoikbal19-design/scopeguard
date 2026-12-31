import type { Change, ChangeRequest, DateText, Project, Totals } from "./types";

/** Rounds to whole cents, so that 0.1 + 0.2 stays 0.3. */
export const toCents = (n: number) => Math.round(n * 100) / 100;

/** Adds calendar days in UTC, so that no time zone can move the date. */
export function addDays(date: DateText, days: number): DateText {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/** Today's date on the visitor's own clock. */
export function today(now = new Date()): DateText {
  const two = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

export const suggestedCost = (hours: number, hourlyRate: number) => toCents(hours * hourlyRate);

/** Agreed totals plus every approved request. Pending requests never count. */
export function currentTotals(project: Project, requests: ChangeRequest[]): Totals {
  const approved = requests.filter((r) => r.projectId === project.id && r.status === "approved");
  return {
    budget: toCents(approved.reduce((sum, r) => sum + r.cost, project.agreedBudget)),
    deadline: addDays(project.agreedDeadline, approved.reduce((sum, r) => sum + r.extraDays, 0)),
  };
}

export const agreedTotals = (project: Project): Totals => ({
  budget: project.agreedBudget,
  deadline: project.agreedDeadline,
});

/** What the totals would become if this cost and these days were approved. */
export function previewChange(before: Totals, cost: number, extraDays: number): Change {
  return {
    before,
    after: { budget: toCents(before.budget + cost), deadline: addDays(before.deadline, extraDays) },
  };
}

/** Answered requests use the totals the client saw. Pending ones use today's. */
export function changeFor(request: ChangeRequest, current: Totals): Change {
  const { budgetBefore, budgetAfter, deadlineBefore, deadlineAfter } = request;
  if (budgetBefore !== null && budgetAfter !== null && deadlineBefore !== null && deadlineAfter !== null) {
    return {
      before: { budget: budgetBefore, deadline: deadlineBefore },
      after: { budget: budgetAfter, deadline: deadlineAfter },
    };
  }
  return previewChange(current, request.cost, request.extraDays);
}

export const sameTotals = (a: Totals, b: Totals) => a.budget === b.budget && a.deadline === b.deadline;

export const daysBetween = (from: DateText, to: DateText) =>
  Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);

export const pendingCount = (projectId: string, requests: ChangeRequest[]) =>
  requests.filter((r) => r.projectId === projectId && r.status === "pending").length;
