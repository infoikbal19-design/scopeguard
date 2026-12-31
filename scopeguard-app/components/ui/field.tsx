"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="flex gap-1 text-small text-destructive">
      <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

type Props = {
  id: string;
  label: string;
  value: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  help?: ReactNode;
  error?: string | null;
  multiline?: boolean;
  /** Read-only fields shrink to their text. Used for the client's link. */
  readOnly?: boolean;
  type?: "text" | "date";
  max?: string;
  maxLength?: number;
  inputMode?: "numeric" | "decimal";
  autoComplete?: string;
  prefix?: string;
  suffix?: string;
};

/** One labelled field. The error replaces the help text. */
export function Field({ id, label, value, onChange, onBlur, help, error, multiline, readOnly, prefix, suffix, ...rest }: Props) {
  const area = useRef<HTMLTextAreaElement>(null);
  // Browsers without `field-sizing` need the height set by hand.
  useLayoutEffect(() => {
    const el = area.current;
    if (!el || CSS.supports("field-sizing", "content")) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight + 2}px`;
  }, [value]);

  const shared = {
    id,
    value,
    onBlur,
    readOnly,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : help ? `${id}-help` : undefined,
    className: cn(
      "focus-ring block w-full min-w-0 rounded-control border bg-card py-2 text-body transition-colors",
      error ? "border-destructive inset-ring-1 inset-ring-destructive" : "border-input",
      prefix ? "pl-8" : "pl-3",
      suffix ? "pr-16" : "pr-3",
    ),
  };
  return (
    <div className="flex w-full min-w-0 flex-col gap-2">
      <label htmlFor={id} className="text-small font-medium">{label}</label>
      {multiline || readOnly ? (
        <textarea
          {...shared}
          ref={area}
          rows={readOnly ? 1 : 3}
          onChange={(e) => onChange?.(e.target.value)}
          className={cn(shared.className, "field-sizing-content resize-none", readOnly ? "min-h-target-min break-all" : "min-h-textarea")}
        />
      ) : (
        <div className="relative">
          {prefix && <span aria-hidden className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-body text-muted-foreground">{prefix}</span>}
          <input {...rest} {...shared} onChange={(e) => onChange?.(e.target.value)} className={cn(shared.className, "min-h-target-min appearance-none text-left")} />
          {suffix && <span aria-hidden className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-body text-muted-foreground">{suffix}</span>}
        </div>
      )}
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : help ? <p id={`${id}-help`} className="text-small text-muted-foreground">{help}</p> : null}
    </div>
  );
}
