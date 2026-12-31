"use client";

import { useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import type { BadgeKind } from "@/lib/text";
import { cn } from "@/lib/utils";
import { solidColor, StatusBadge } from "./status-badge";

/** Every row that opens a panel has this id, so that focus can go back to it. */
export const rowId = (id: string) => `row-${id}`;

/** Keeps the last thing that was open, so that the panel is not empty while it slides out. */
export function useLast<T>(value: T | null) {
  const [last, setLast] = useState(value);
  if (value && value !== last) setLast(value);
  return value ?? last;
}

/** Details beside the project. On a phone it is a full page. The colour of its header is the colour of the status. */
export function SidePanel({ open, onClose, row, title, badges, children }: { open: boolean; onClose: () => void; /** What it was opened from. */ row: string; title: string; badges: BadgeKind[]; children: ReactNode }) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => { if (!next) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-overlay data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in" />
        <Dialog.Content
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => { e.preventDefault(); (e.currentTarget as HTMLElement).focus(); }}
          onCloseAutoFocus={(e) => { e.preventDefault(); document.getElementById(rowId(row))?.focus(); }}
          className="fixed inset-y-0 right-0 z-40 flex w-full flex-col overflow-y-auto bg-card outline-none max-md:scroll-pb-28 data-[state=closed]:animate-slide-out data-[state=open]:animate-slide-in md:max-w-panel"
        >
          <div className={cn("flex shrink-0 items-start gap-3 px-4 py-5 transition-colors md:p-7 md:pb-6", solidColor(badges[0]))}>
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <Dialog.Title className="text-display font-semibold wrap-break-word text-foreground">{title}</Dialog.Title>
              <div className="flex flex-wrap gap-2">{badges.map((b) => <StatusBadge key={b} status={b} plain />)}</div>
            </div>
            <Dialog.Close aria-label="Close" className="focus-ring flex size-target-min shrink-0 items-center justify-center rounded-control bg-card text-foreground transition-colors hover:bg-muted"><X aria-hidden className="size-5" /></Dialog.Close>
          </div>
          <div className="flex flex-col gap-6 px-4 py-5 has-[[data-bar]]:max-md:pb-bar md:p-7">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
