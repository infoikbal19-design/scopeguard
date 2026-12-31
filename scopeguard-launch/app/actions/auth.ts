"use server";

import { validateEmail, validateLogin, validateNewPassword, validateSignup } from "@/lib/validation";
import { askReset, confirmAddress, correctEmail, logIn, resetPassword, sendConfirmation, signUp } from "@/server/accounts";
import { forAccount, openForm, accountForm, text } from "@/server/action";
import { currentAccount, firstPage, logInAs, logOutHere, visitor } from "@/server/session";

export const signUpAction = openForm({ email: "", password: "", terms: false }, validateSignup, async (form) => {
  const result = await signUp(form, await visitor());
  if (!result.ok) return result;
  await logInAs(result.account.id);
  return { ok: true } as const;
});

export const logInAction = openForm({ email: "", password: "" }, validateLogin, async (form, next: string | null) => {
  const result = await logIn(form, (await visitor()).ip);
  if (!result.ok) return result;
  await logInAs(result.account.id);
  return { ok: true, to: firstPage(result.account, next) } as const;
});

export async function logOutAction() {
  await logOutHere();
  return { ok: true } as const;
}

export const sendConfirmationAction = forAccount(sendConfirmation, { early: true });
export const correctEmailAction = accountForm({ email: "" }, validateEmail, (account, { email }) => correctEmail(account, email), { early: true });

/** Asked every few seconds, because the link may be opened on another device. */
export async function isConfirmedAction() {
  return { ok: true, confirmed: !!(await currentAccount())?.emailConfirmedAt } as const;
}

export async function confirmAddressAction(token: string) {
  const result = await confirmAddress(text(token));
  if (!result.ok) return result;
  const mine = (await currentAccount())?.id === result.accountId;
  return { ok: true, kind: result.kind, mine } as const;
}

export const askResetAction = openForm({ email: "" }, validateEmail, async ({ email }) => {
  await askReset(email, (await visitor()).ip);
  return { ok: true } as const;
});

export const resetPasswordAction = openForm({ password: "", repeat: "" }, validateNewPassword, async ({ password }, token: string) => {
  const result = await resetPassword(text(token), password);
  if (!result.ok) return result;
  await logInAs(result.account.id);
  return { ok: true } as const;
});
