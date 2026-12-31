"use client";

import { useRef, type ReactNode } from "react";
import { AlertDialog } from "radix-ui";
import { cn } from "@/lib/utils";
import { Scene, type SceneName } from "../art";
import { Button } from "./button";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  text: string;
  /** The safe choice. Focus starts here, and Escape means the same. */
  cancel: string;
  confirm: string;
  onConfirm: () => void;
  /** Red, for steps that cannot be undone. */
  danger?: boolean;
  /** One more choice, between the two. */
  other?: ReactNode;
  /** While it works. The dialog then stays open after the press. */
  busy?: string | false;
  /** The picture on top. Pink says goodbye to something, and blue explains. */
  scene: SceneName;
  on: "blush" | "sky";
  /** More to read before the buttons. */
  children?: ReactNode;
  /** On a phone, a message in the dialog is worth more than the picture. */
  crowded?: boolean;
  /** Return true if this moved focus itself. */
  onClosed?: () => boolean;
};

export function ConfirmDialog({ open, onOpenChange, title, text, confirm, cancel, onConfirm, onClosed, danger, other, busy, scene, on, children, crowded }: Props) {
  const opener = useRef<HTMLElement | null>(null);
  return (
    <AlertDialog.Root open={open} onOpenChange={(next) => { if (!busy) onOpenChange(next); }}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 z-50 bg-overlay data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in" />
        <AlertDialog.Content
          onOpenAutoFocus={() => { opener.current = document.activeElement as HTMLElement | null; }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            if (!onClosed?.()) opener.current?.focus();
          }}
          className="fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-panel flex-col overflow-y-auto rounded-dialog bg-card shadow-overlay outline-none data-[state=closed]:animate-fade-out data-[state=open]:animate-rise"
        >
          <div className={cn("flex shrink-0 justify-center pt-3 md:pt-5", on === "sky" ? "bg-sky" : "bg-blush", crowded && "max-md:hidden")}><Scene name={scene} on={on === "blush" ? "blush" : "light"} /></div>
          <div className="flex flex-col gap-5 p-5 md:gap-6 md:p-7">
            <div className="flex flex-col gap-2">
              <AlertDialog.Title className="text-title font-semibold wrap-break-word">{title}</AlertDialog.Title>
              <AlertDialog.Description className="text-body wrap-break-word text-muted-foreground">{text}</AlertDialog.Description>
            </div>
            {children}
            <div className="flex flex-col-reverse gap-3 md:flex-row md:flex-wrap md:justify-end">
              <AlertDialog.Cancel asChild><Button variant={other ? "quiet" : "outline"}>{cancel}</Button></AlertDialog.Cancel>
              {other}
              <AlertDialog.Action asChild>
                <Button variant={danger ? "danger" : "primary"} busy={busy} onClick={(e) => { if (busy !== undefined) e.preventDefault(); if (!busy) onConfirm(); }}>{confirm}</Button>
              </AlertDialog.Action>
            </div>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}

/** Goes with hooks/use-leave-guard.ts. */
export const LeaveDialog = ({ asking, stay, leave }: { asking: boolean; stay: () => void; leave: () => void }) => (
  <ConfirmDialog open={asking} onOpenChange={(open) => { if (!open) stay(); }} scene="oops" on="blush" title="Leave without saving?" text="What you typed on this page will be lost." cancel="Keep editing" confirm="Leave" danger onConfirm={leave} />
);
