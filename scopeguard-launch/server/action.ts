import "server-only";
import { readForm, type Validate } from "@/lib/validation";
import type { Account } from "./accounts";
import { currentAccount, isReady } from "./session";

/* Every server action is made with one of these, so that no action can forget
   to check who is asking, or to check the form again on the server. */

const loggedOut = { ok: false, problem: "loggedOut" } as const;
type Invalid = { ok: false; problem: "invalid"; errors: Record<string, string | undefined> };

/** Reads and checks a form, then runs. Open to anybody. */
export function openForm<T extends object, A extends unknown[], R>(shape: T, validate: Validate<T>, run: (form: T, ...rest: A) => Promise<R>) {
  return async (input: T, ...rest: A): Promise<R | Invalid> => {
    const form = readForm(input, shape);
    const errors = validate(form);
    return Object.keys(errors).length ? { ok: false, problem: "invalid", errors } : run(form, ...rest);
  };
}

/** Runs only for a designer who is logged in. `early` also allows accounts that are not set up yet. */
export function forAccount<A extends unknown[], R>(run: (account: Account, ...rest: A) => Promise<R>, { early = false } = {}) {
  return async (...rest: A): Promise<R | typeof loggedOut> => {
    const account = await currentAccount();
    return account && (early || isReady(account)) ? run(account, ...rest) : loggedOut;
  };
}

export function accountForm<T extends object, A extends unknown[], R>(shape: T, validate: Validate<T>, run: (account: Account, form: T, ...rest: A) => Promise<R>, options?: { early?: boolean }) {
  return forAccount((account, input: T, ...rest: A) => openForm(shape, validate, (form: T, ...more: A) => run(account, form, ...more))(input, ...rest), options);
}

/** Ids come from the browser too. */
export const text = (value: unknown) => { if (typeof value !== "string" || value.length > 200) throw new Error("Bad value"); return value; };
