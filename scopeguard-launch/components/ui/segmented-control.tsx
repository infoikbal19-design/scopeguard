"use client";

import { Check } from "lucide-react";
import { RadioGroup } from "radix-ui";
import { cn } from "@/lib/utils";
import { FieldError } from "./field";

type Props<T extends string> = { id: string; label: string; options: { value: T; label: string }[]; value: T | null; onChange: (value: T) => void; error?: string | null };

/** A radio group drawn as equal buttons. Arrow keys move and choose. */
export function SegmentedControl<T extends string>({ id, label, options, value, onChange, error }: Props<T>) {
  return (
    <div className="flex flex-col gap-2">
      <span id={`${id}-label`} className="text-small font-medium">{label}</span>
      <RadioGroup.Root
        value={value}
        onValueChange={(v) => onChange(v as T)}
        aria-labelledby={`${id}-label`}
        aria-describedby={error ? `${id}-hint` : undefined}
        aria-invalid={error ? true : undefined}
        aria-required
        className="flex flex-wrap gap-2"
      >
        {options.map((o, i) => {
          const chosen = o.value === value;
          return (
            <RadioGroup.Item
              key={o.value}
              value={o.value}
              id={i === 0 ? id : undefined}
              className={cn(
                "focus-ring flex min-h-13 flex-1 items-center justify-center gap-2 rounded-control border px-3 text-body whitespace-nowrap transition-colors",
                error ? "border-destructive inset-ring-1 inset-ring-destructive" : chosen ? "border-primary inset-ring-1 inset-ring-primary" : "border-input",
                chosen ? "bg-primary-subtle font-semibold text-primary" : "bg-card font-medium hover:bg-muted",
              )}
            >
              {chosen && <Check aria-hidden className="size-5" />}
              {o.label}
            </RadioGroup.Item>
          );
        })}
      </RadioGroup.Root>
      {error && <FieldError id={`${id}-hint`}>{error}</FieldError>}
    </div>
  );
}
