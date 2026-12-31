"use client";

import { useCallback, useRef, useState, type FormEvent } from "react";
import type { Errors } from "@/lib/types";
import type { Validate } from "@/lib/validation";
import { focusOn } from "@/lib/utils";
import { useAction } from "./use-action";

type Outcome = { ok: true } | { ok: false; problem: string; errors?: Record<string, string | undefined> };
type Options<T, R> = {
  /** Also the start of every field's id. */
  id: string;
  initial: T;
  validate: Validate<T>;
  action: (values: T) => Promise<R>;
  /** Problems that belong to one field, such as a wrong password. */
  fieldProblems?: Partial<Record<string, Errors<T>>>;
  onOk?: (result: Extract<R, { ok: true }>, values: T) => void;
};
type KeysOf<T, V> = { [K in keyof T]: T[K] extends V ? K : never }[keyof T] & string;

/** Every form in the app. Errors show after the first try, move focus to the first field that needs
    work, and are checked again while typing. (Not on blur: an error that goes away then would move
    the button that is being pressed.) Nothing that was typed is ever lost. */
export function useForm<T extends object, R extends Outcome>({ id, initial, validate, action, fieldProblems, onOk }: Options<T, R>) {
  const [values, showValues] = useState(initial);
  const latest = useRef(initial);
  const [errors, setErrors] = useState<Errors<T>>({});
  const save = useAction(action);

  const setValues = useCallback((change: (old: T) => T) => {
    const next = latest.current = change(latest.current);
    showValues(next);
    setErrors((shown) => {
      const found = Object.keys(shown).length ? validate(next) : shown;
      return Object.fromEntries(Object.keys(shown).filter((k) => found[k as keyof T & string]).map((k) => [k, found[k as keyof T & string]])) as Errors<T>;
    });
  }, [validate]);
  const set = useCallback(<K extends keyof T>(name: K, value: T[K]) => setValues((old) => ({ ...old, [name]: value })), [setValues]);
  function show(found: Errors<T>) {
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) focusOn(`${id}-${first}`);
    return !first;
  }

  async function submit(e?: FormEvent) {
    e?.preventDefault();
    save.clear();
    if (!show(validate(values))) return;
    const result = await save.run(values);
    if (result?.ok) onOk?.(result as Extract<R, { ok: true }>, values);
    else if (result && !result.ok) {
      const found = (result.errors as Errors<T> | undefined) ?? fieldProblems?.[result.problem];
      if (found) { save.clear(); show(found); }
    }
  }

  const common = <K extends keyof T & string>(name: K) => ({ id: `${id}-${name}`, error: errors[name] });
  return {
    id, values, set, setValues, errors, submit, ...save,
    form: { id, onSubmit: submit, noValidate: true },
    /** For text fields and lists. */
    field: <K extends KeysOf<T, string | string[]>>(name: K) => ({ ...common(name), value: values[name], onChange: (v: T[K]) => set(name, v) }),
    checkbox: <K extends KeysOf<T, boolean>>(name: K) => ({ ...common(name), checked: values[name] as boolean, onChange: (v: boolean) => set(name, v as T[K]) }),
  };
}
