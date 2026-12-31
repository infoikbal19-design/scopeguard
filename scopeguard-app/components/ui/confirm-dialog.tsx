"use client";

import { useRef } from "react";
import { AlertDialog } from "radix-ui";
import { Button } from "./button";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  text: string;
  confirm: string;
  cancel: string;
  onConfirm: () => void;
  /** Return true if this moved focus itself. */
  onClosed?: () => boolean;
};

/** Focus starts on the safe choice, and Escape means the safe choice. */
export function ConfirmDialog({ open, onOpenChange, title, text, confirm, cancel, onConfirm, onClosed }: Props) {
  const opener = useRef<HTMLElement | null>(null);
  return (
    <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay data-motion className="fixed inset-0 z-50 bg-overlay data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in" />
        <AlertDialog.Content
          data-motion
          onOpenAutoFocus={() => { opener.current = document.activeElement as HTMLElement | null; }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            if (!onClosed?.()) opener.current?.focus();
          }}
          className="fixed inset-0 z-50 m-auto flex h-fit max-h-dvh w-[calc(100%-2rem)] max-w-panel flex-col gap-6 overflow-y-auto rounded-card bg-card p-6 shadow-overlay outline-none data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in"
        >
          <div className="flex flex-col gap-2">
            <AlertDialog.Title className="text-heading font-semibold">{title}</AlertDialog.Title>
            <AlertDialog.Description className="text-body text-muted-foreground">{text}</AlertDialog.Description>
          </div>
          <div className="flex flex-col gap-3 md:flex-row md:justify-end">
            <AlertDialog.Cancel asChild><Button variant="outline">{cancel}</Button></AlertDialog.Cancel>
            <AlertDialog.Action asChild><Button variant="danger" onClick={onConfirm}>{confirm}</Button></AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
