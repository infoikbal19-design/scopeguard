import type { ComponentProps, ReactNode } from "react";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary: "border-transparent bg-primary px-4.5 font-semibold text-primary-foreground hover:bg-primary-hover aria-busy:bg-primary-hover",
  outline: "border-input bg-card px-4.5 font-medium text-foreground hover:bg-muted",
  quiet: "border-transparent px-3 font-medium text-primary hover:bg-muted",
  danger: "border-transparent bg-destructive px-4.5 font-semibold text-white hover:bg-destructive-hover",
};

type Props = ComponentProps<"button"> & {
  variant?: keyof typeof VARIANTS;
  asChild?: boolean;
  /** While it works, the button says this instead, such as "Saving…". Screen readers hear it too. */
  busy?: string | false;
};

/** A button, or a link that looks like one with `asChild`. Icons are 20 px. */
export function Button({ variant = "primary", asChild, busy, className, type = "button", children, ...props }: Props) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <>
      <Comp
        {...(asChild ? {} : { type, "aria-busy": busy ? true : undefined })}
        className={cn(
          "focus-ring edge inline-flex min-h-12 items-center justify-center gap-2 rounded-control text-center text-body transition active:translate-y-px md:min-h-11.5 [&_svg]:size-5 [&_svg]:shrink-0",
          VARIANTS[variant],
          className,
        )}
        {...props}
      >
        {busy || children}
      </Comp>
      {busy !== undefined && <span role="status" className="sr-only">{busy}</span>}
    </>
  );
}

/** Buttons side by side. On a phone they are under each other, and as wide as the page. */
export const Buttons = ({ children }: { children: ReactNode }) => <div className="flex flex-col gap-3 md:flex-row md:flex-wrap">{children}</div>;
