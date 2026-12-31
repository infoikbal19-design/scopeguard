"use server";

import { validateBusiness, validateChangeEmail, validateChangePassword } from "@/lib/validation";
import { askNewEmail, changePassword, closeAccount, makeExport, saveBusiness, sendNewEmailLink, updateAccount } from "@/server/accounts";
import { accountForm, forAccount, text } from "@/server/action";
import { cancelPlan, keepPlan } from "@/server/billing";
import { offerIsReady } from "@/server/config";
import { payments } from "@/server/payments";
import { logOutHere, rememberClosed, sessionToken, visitor } from "@/server/session";

const ok = { ok: true } as const;

export const saveBusinessAction = accountForm({ businessName: "", currency: "", hourlyRate: "" }, validateBusiness, async (account, form) => {
  if (!account.emailConfirmedAt) return { ok: false, problem: "loggedOut" } as const;
  await saveBusiness(account.id, form, (await visitor()).timeZone);
  return ok;
}, { early: true });

export const askNewEmailAction = accountForm({ email: "", password: "" }, validateChangeEmail, askNewEmail);
export const sendNewEmailLinkAction = forAccount(sendNewEmailLink);
export const cancelNewEmailAction = forAccount(async (account) => { await updateAccount(account.id, { newEmail: null }); return ok; });
export const changePasswordAction = accountForm({ current: "", password: "" }, validateChangePassword, async (account, form) => changePassword(account, form, (await sessionToken())!));

export const saveEmailChoicesAction = forAccount(async (account, answers: boolean, noAnswer: boolean) => {
  await updateAccount(account.id, { emailAnswers: answers === true, emailNoAnswer: noAnswer === true });
  return ok;
});
export const makeExportAction = forAccount(async (account) => { await makeExport(account); return ok; });
export const closeAccountAction = forAccount(async (account, typed: string) => {
  const result = await closeAccount(account, text(typed));
  if (result.ok) { await logOutHere(); await rememberClosed(account.email); }
  return result;
});

/* Plans */
export const startPaymentAction = forAccount(async (account) => {
  if (!offerIsReady || account.plan === "paid") return { ok: false, problem: "notReady" } as const;
  return { ok: true, url: await payments.checkoutUrl(account) } as const;
});
export const openCardAction = forAccount(async (account) => (account.customerId ? ({ ok: true, url: await payments.cardUrl(account) } as const) : ({ ok: false, problem: "notReady" } as const)));
export const cancelPlanAction = forAccount(async (account) => { if (account.subscriptionId) await cancelPlan(account); return ok; });
export const keepPlanAction = forAccount(async (account) => { if (account.subscriptionId && account.endsAt) await keepPlan(account); return ok; });
