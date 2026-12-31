import type { ComponentProps } from "react";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary: "border-transparent bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-hover aria-busy:bg-primary-hover",
  outline: "border-input bg-card text-foreground hover:bg-muted active:bg-muted",
  quiet: "border-transparent text-primary hover:bg-muted active:bg-muted",
  danger: "border-transparent bg-destructive text-primary-foreground hover:bg-destructive-hover active:bg-destructive-hover",
};

/** A button, or a link that looks like one with `asChild`. Icons are 20 px. */
export function Button({ variant = "primary", asChild, className, type = "button", ...props }: ComponentProps<"button"> & { variant?: keyof typeof VARIANTS; asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      {...(asChild ? {} : { type })}
      className={cn(
        "focus-ring inline-flex min-h-target-min shrink-0 items-center justify-center gap-2 rounded-control border px-4 text-center text-body font-medium transition-colors [&_svg]:size-5 [&_svg]:shrink-0",
        VARIANTS[variant],
        className,
      )}
      {...props}
    />
  );
}
