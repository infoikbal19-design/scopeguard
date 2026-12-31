"use client";

import { useRef, useState, type ReactNode } from "react";
import { Undo2, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { changeFor } from "@/lib/calculations";
import { withdrawRequest } from "@/lib/store";
import { approvedForDesigner, hoursText, longDate, money, shortDate } from "@/lib/text";
import type { Change, ChangeRequest, Totals } from "@/lib/types";
import { RequestComparison } from "./comparison-panel";
import { CopiedToast, CopyButton, CopyFailed, LinkField, useCopyLink } from "./copy-link";
import { FixedBar } from "./page-shell";
import { Button } from "./ui/button";
import { ConfirmDialog } from "./ui/confirm-dialog";
import { InlineMessage, type Message } from "./ui/inline-message";
import { StatusBadge } from "./ui/status-badge";
import { useIsPhone } from "./use-media";

export const requestRowId = (id: string) => `request-${id}`;

type Props = { request: ChangeRequest | null; current: Totals; onClose: () => void };

export function RequestDetails({ request, current, onClose }: Props) {
  // Keeps the last request while the panel slides out.
  const [shown, setShown] = useState(request);
  if (request && request !== shown) setShown(request);

  return (
    <Dialog.Root open={request !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay data-motion className="fixed inset-0 z-40 bg-overlay data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in" />
        <Dialog.Content
          data-motion
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => { e.preventDefault(); (e.currentTarget as HTMLElement).focus(); }}
          onCloseAutoFocus={(e) => { e.preventDefault(); if (shown) document.getElementById(requestRowId(shown.id))?.focus(); }}
          className="fixed inset-y-0 right-0 z-40 flex w-full scroll-pb-28 flex-col overflow-y-auto bg-card outline-none data-[state=closed]:animate-slide-out data-[state=open]:animate-slide-in md:max-w-panel md:scroll-pb-6"
        >
          {shown && <Details key={shown.id} request={shown} current={current} />}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function statusMessage(r: ChangeRequest, change: Change, answeredFirst: boolean): Message {
  const date = r.answeredOn && longDate(r.answeredOn);
  const first = "Your client answered first, so this request was not withdrawn.";
  switch (r.status) {
    case "pending": return { tone: "warning", title: "Waiting for the client", text: "You can copy the link again, or withdraw the request." };
    case "approved": return { tone: "success", title: `Approved by ${r.answeredBy} on ${date}`, text: answeredFirst ? first : approvedForDesigner(change, r) };
    case "declined": return { tone: "info", title: `Declined on ${date}`, text: [r.clientComment && `“${r.clientComment}”`, answeredFirst && first].filter(Boolean).join(" ") || undefined };
    case "included": return { tone: "info", title: "Included in the agreement", text: "Your client was not asked. The budget and deadline did not change." };
    case "withdrawn": return { tone: "info", title: "You withdrew this request", text: "Your client can no longer answer it. The budget and deadline did not change." };
  }
}

const Fact = ({ label, wide, children }: { label: string; wide?: boolean; children: ReactNode }) => (
  <div className={wide ? "col-span-2 min-w-0" : "min-w-0"}>
    <dt className="text-small font-medium text-muted-foreground">{label}</dt>
    <dd className="text-body wrap-break-word whitespace-pre-line">{children}</dd>
  </div>
);

function Details({ request: r, current }: { request: ChangeRequest; current: Totals }) {
  const phone = useIsPhone();
  const link = useCopyLink(r.id);
  const [confirming, setConfirming] = useState(false);
  const [withdrawal, setWithdrawal] = useState<"saved" | "failed" | "closed" | null>(null);
  const status = useRef<HTMLDivElement>(null);
  const failure = useRef<HTMLDivElement>(null);
  const pressed = useRef(false);

  const pending = r.status === "pending";
  const change = changeFor(r, current);

  function openConfirm() {
    pressed.current = false;
    setWithdrawal(null);
    setConfirming(true);
  }
  function withdraw() {
    pressed.current = true;
    setWithdrawal(withdrawRequest(r.id));
  }
  // After withdrawing, the button may be gone, so focus goes to the outcome.
  function focusOutcome() {
    if (!pressed.current) return false;
    (failure.current ?? status.current)?.focus();
    return true;
  }

  const copy = <CopyButton key="copy" {...link} />;
  const withdrawButton = <Button key="withdraw" variant="outline" onClick={openConfirm}>{!phone && <Undo2 aria-hidden />}Withdraw</Button>;

  return (
    <>
      <div className="flex flex-col gap-6 p-4 md:p-6">
        <div className="flex items-start gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-2 pt-2">
            <Dialog.Title className="text-heading font-semibold wrap-break-word">{r.title}</Dialog.Title>
            <StatusBadge status={r.status} />
          </div>
          <Dialog.Close aria-label="Close" className="focus-ring flex size-target-min shrink-0 items-center justify-center rounded-control transition-colors hover:bg-muted"><X aria-hidden className="size-5" /></Dialog.Close>
        </div>

        <InlineMessage ref={status} {...statusMessage(r, change, withdrawal === "closed")} />

        <dl className="grid grid-cols-2 gap-x-4 gap-y-6">
          <Fact wide label="What was asked">{`“${r.clientMessage}”`}</Fact>
          <Fact wide label="Reason">{r.reason}</Fact>
          <Fact label="Date received">{shortDate(r.receivedOn)}</Fact>
          <Fact label="Decision">{r.scope === "in" ? "In scope" : "Out of scope"}</Fact>
          <Fact label="Cost">{r.hours === null ? money(r.cost) : `${money(r.cost)} for ${hoursText(r.hours)}`}</Fact>
          <Fact label="Extra days">{r.extraDays}</Fact>
        </dl>

        {(r.status === "pending" || r.status === "approved" || r.status === "declined") && (
          <RequestComparison state={r.status === "pending" ? "waiting" : r.status} change={change} price={r} />
        )}

        {pending && (
          <>
            {withdrawal === "failed" && <InlineMessage ref={failure} tone="error" title="We could not withdraw this request" text="It is still waiting for the client. Try again." />}
            {link.failed && <><CopyFailed /><LinkField {...link} /></>}
            {!phone && <div className="flex flex-wrap gap-3">{[copy, withdrawButton]}</div>}
            <CopiedToast {...link} />
          </>
        )}
      </div>
      {pending && phone && <FixedBar>{[withdrawButton, copy]}</FixedBar>}

      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        title="Withdraw this request?"
        text="Your client will no longer be able to answer it. This cannot be undone."
        confirm="Withdraw request"
        cancel="Keep request"
        onConfirm={withdraw}
        onClosed={focusOutcome}
      />
    </>
  );
}
