import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The page's main buttons. On a phone they stay at the bottom of the window, with the main one on the right.
    On a very short window they go back into the page, so that they cover nothing. */
export function ActionBar({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      data-bar
      className={cn(
        "flex flex-wrap items-center gap-3",
        "max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-10 max-md:flex-row-reverse max-md:border-t max-md:border-border max-md:bg-card max-md:p-4 max-md:shadow-bar max-md:*:min-w-fit max-md:*:flex-1",
        "max-md:[@media(height<24rem)]:static",
        className,
      )}
    >
      {children}
    </div>
  );
}
