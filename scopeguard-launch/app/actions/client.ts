"use server";

import type { Totals } from "@/lib/types";
import { isDate, validateApprove, validateDecline, validateImprovement, validateQuestion } from "@/lib/validation";
import { openForm, text } from "@/server/action";
import { countTry } from "@/server/attempts";
import { findPortal, suggest } from "@/server/improvements";
import { answer, ask, type Answer } from "@/server/requests";
import { currentAccount } from "@/server/session";

/** A designer who is logged in cannot answer for their own client. */
async function isOwn(token: string) {
  const account = await currentAccount();
  return !!account && (await findPortal(token))?.account.id === account.id;
}
const own = { ok: false, problem: "own" } as const;

async function give(token: string, id: string, given: Answer, seen: Totals) {
  if (typeof seen?.budget !== "number" || !isDate(String(seen.deadline))) throw new Error("Bad value");
  return (await isOwn(text(token))) ? own : answer(token, text(id), given, seen);
}
export const approveAction = openForm({ name: "" }, validateApprove, ({ name }, token: string, id: string, seen: Totals) => give(token, id, { type: "approved", name }, seen));
export const declineAction = openForm({ comment: "" }, validateDecline, ({ comment }, token: string, id: string, seen: Totals) => give(token, id, { type: "declined", comment }, seen));

/** Anything a client writes counts toward the same limit. */
async function write<R>(token: string, save: () => Promise<R>) {
  if (await isOwn(text(token))) return own;
  return (await countTry("clientText", token)) ? save() : ({ ok: false, problem: "tooMany" } as const);
}
export const askAction = openForm({ name: "", question: "" }, validateQuestion, (form, token: string, id: string) => write(token, () => ask(token, text(id), form)));
export const suggestAction = openForm({ name: "", text: "" }, validateImprovement, (form, token: string) => write(token, () => suggest(token, form)));
