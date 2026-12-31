export const FREE_LIMIT = 1;
export type Plan = "free" | "paid";
/** Null while it is not decided. */
export type PaidOffer = { price: string | null; limit: number | null };

export const priceText = (offer: PaidOffer) => `${offer.price ?? "[Price]"} a month`;
export const FREE_POINTS = [`${FREE_LIMIT} active project`, "Every request, answer and client email", "Closed projects stay readable"];
export const paidPoints = (offer: PaidOffer) => [`${offer.limit ?? "[Number]"} active projects`, "Everything in the free plan", "Cancel at any time"];

type Owner = { plan: Plan; activeProjectId: string | null };

/** What the plan allows right now. Worked out from the projects, so it can never be out of date. */
export function planUse(owner: Owner, openIds: string[], offer: PaidOffer) {
  const limit = owner.plan === "paid" ? (offer.limit ?? Infinity) : FREE_LIMIT;
  const over = openIds.length > limit;
  const chosen = owner.activeProjectId && openIds.includes(owner.activeProjectId) ? owner.activeProjectId : null;
  // Only the free plan makes projects read-only. A paid account is never over its limit, unless the limit is lowered.
  const mustChoose = owner.plan === "free" && over && !chosen;
  const isReadOnly = (id: string) => owner.plan === "free" && over && id !== chosen;
  return { limit, used: openIds.length, canCreate: openIds.length < limit, mustChoose, isReadOnly };
}
