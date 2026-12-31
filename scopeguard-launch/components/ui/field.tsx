"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Check, ChevronDown, CircleAlert, Plus, X } from "lucide-react";
import { cn, focusOn } from "@/lib/utils";
import { TextLink } from "./text-link";

export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="flex animate-fade-in gap-1 text-small text-destructive">
      <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

type Shared = { id: string; label: string; help?: ReactNode; error?: string | null };
/** The error replaces the help text. */
const Hint = ({ id, help, error }: Omit<Shared, "label">) =>
  error ? <FieldError id={`${id}-hint`}>{error}</FieldError> : help ? <p id={`${id}-hint`} className="text-small text-muted-foreground">{help}</p> : null;
const described = ({ id, help, error }: Omit<Shared, "label">) => ({ "aria-invalid": error ? true : undefined, "aria-describedby": error || help ? `${id}-hint` : undefined });
export const control = (error?: string | null) => cn("focus-ring block w-full min-w-0 rounded-field border bg-card py-2.5 text-body transition-colors", error ? "border-destructive inset-ring-1 inset-ring-destructive" : "border-input");
const side = "absolute inset-y-0 flex items-center text-body text-muted-foreground";

function Labelled({ id, label, help, error, children }: Shared & { children: ReactNode }) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-2">
      <label htmlFor={id} className="text-small font-medium">{label}</label>
      {children}
      <Hint id={id} help={help} error={error} />
    </div>
  );
}

type FieldProps = Shared & {
  value: string;
  onChange?: (value: string) => void;
  multiline?: boolean;
  disabled?: boolean;
  type?: "text" | "email" | "password" | "date";
  max?: string;
  maxLength?: number;
  inputMode?: "numeric" | "decimal";
  autoComplete?: string;
  prefix?: string;
  suffix?: string;
};

/** One labelled text field, date, password or longer text. */
export function Field({ id, label, value, onChange, help, error, multiline, prefix, suffix, type = "text", ...rest }: FieldProps) {
  const area = useRef<HTMLTextAreaElement>(null);
  const [shown, setShown] = useState(false);
  // Browsers without `field-sizing` need the height set by hand.
  useLayoutEffect(() => {
    const el = area.current;
    if (!el || CSS.supports("field-sizing", "content")) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight + 2}px`;
  }, [value]);

  const secret = type === "password";
  const shared = {
    id, value, disabled: rest.disabled, autoComplete: rest.autoComplete, ...described({ id, help, error }),
    className: cn(control(error), !prefix ? "pl-3.5" : prefix.length > 1 ? "pl-14" : "pl-8", suffix || secret ? (suffix && suffix.length > 6 ? "pr-22" : "pr-16") : "pr-3.5"),
  };
  return (
    <Labelled {...{ id, label, help, error }}>
      {multiline ? (
        <textarea
          {...shared}
          ref={area}
          rows={3}
          onChange={(e) => onChange?.(e.target.value)}
          className={cn(shared.className, "field-sizing-content min-h-textarea resize-none")}
        />
      ) : (
        <div className="relative">
          {prefix && <span aria-hidden className={cn(side, "pointer-events-none left-3.5")}>{prefix}</span>}
          <input {...rest} {...shared} type={secret && shown ? "text" : type} onChange={(e) => onChange?.(e.target.value)} className={cn(shared.className, "min-h-field appearance-none text-left")} />
          {suffix && <span aria-hidden className={cn(side, "pointer-events-none right-3.5")}>{suffix}</span>}
          {secret && (
            <button type="button" aria-label={shown ? "Hide password" : "Show password"} aria-controls={id} onClick={() => setShown(!shown)} className={cn(side, "focus-ring right-0 rounded-field px-3.5 text-small font-semibold text-primary underline-offset-4 hover:underline")}>
              {shown ? "Hide" : "Show"}
            </button>
          )}
        </div>
      )}
    </Labelled>
  );
}

export function Select({ id, label, help, error, value, onChange, options }: Shared & { value: string; onChange: (value: string) => void; options: Record<string, string> }) {
  return (
    <Labelled {...{ id, label, help, error }}>
      <div className="relative">
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} {...described({ id, help, error })} className={cn(control(error), "min-h-field appearance-none pr-10 pl-3.5")}>
          {Object.entries(options).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-3.5 right-3.5 size-5 text-muted-foreground" />
      </div>
    </Labelled>
  );
}

export function Checkbox({ id, checked, onChange, error, children }: { id: string; checked: boolean; onChange: (on: boolean) => void; error?: string | null; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex min-h-target-min items-start gap-3 py-2.5">
        <span className="relative flex size-6 shrink-0 items-center justify-center">
          <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} {...described({ id, error })}
            className={cn("focus-ring peer size-5 appearance-none rounded-check border bg-card transition-colors checked:border-primary checked:bg-primary", error ? "border-destructive inset-ring-1 inset-ring-destructive" : "border-input")} />
          <Check aria-hidden className="pointer-events-none absolute hidden size-4 text-primary-foreground peer-checked:block" />
        </span>
        <label htmlFor={id} className="min-w-0 flex-1 text-body">{children}</label>
      </div>
      <Hint id={id} error={error} />
    </div>
  );
}

/** A list with one thing on each line. Enter starts the next line. */
export function ListField({ id, label, help, error, value, onChange, placeholder }: Shared & { value: string[]; onChange: (items: string[]) => void; placeholder: string }) {
  const items = value.length ? value : [""];
  // The first line has the field's own id, so that focus can go to it.
  const lineId = (i: number) => (i ? `${id}-${i}` : id);
  const put = (i: number, text: string) => onChange(items.map((s, n) => (n === i ? text : s)));
  function add(after = items.length - 1) {
    onChange([...items.slice(0, after + 1), "", ...items.slice(after + 1)]);
    focusOn(lineId(after + 1));
  }
  function remove(i: number) {
    onChange(items.filter((_, n) => n !== i));
    focusOn(lineId(Math.max(0, i - 1)));
  }
  return (
    <fieldset className="flex min-w-0 flex-col gap-2">
      <legend className="mb-2 text-small font-medium">{label}</legend>
      {items.map((item, i) => (
        <div key={i} className="flex gap-2">
          <input
            id={lineId(i)} value={item} placeholder={i ? undefined : placeholder} aria-label={`${label}, line ${i + 1}`} maxLength={200} autoComplete="off"
            {...described({ id, help, error: i ? null : error })}
            onChange={(e) => put(i, e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing) { e.preventDefault(); if (item.trim()) add(i); } }}
            className={cn(control(i ? null : error), "min-h-field px-3.5 placeholder:text-muted-foreground")}
          />
          {items.length > 1 && (
            <button type="button" aria-label={item ? `Remove ${item}` : `Remove line ${i + 1}`} onClick={() => remove(i)} className="focus-ring flex h-field w-target-min shrink-0 items-center justify-center rounded-field text-muted-foreground transition-colors hover:bg-muted">
              <X aria-hidden className="size-5" />
            </button>
          )}
        </div>
      ))}
      <Hint id={id} help={help} error={error} />
      <TextLink onClick={() => add()}><Plus aria-hidden />Add another</TextLink>
    </fieldset>
  );
}
