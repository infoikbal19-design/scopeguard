"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, MessageCircle, Send, Undo2 } from "lucide-react";
import Link from "next/link";
import { correctClientEmailAction, replyAction, sendAgainAction, withdrawAction } from "@/app/actions/work";
import { useAction } from "@/hooks/use-action";
import { useForm } from "@/hooks/use-form";
import { previewChange } from "@/lib/calculations";
import { DAYS_BEFORE_REMINDER, PATHS } from "@/lib/site";
import { approvedForDesigner, hoursText, longDate, longDateTime, money, quote, sentences, shortDate, shortDateTime } from "@/lib/text";
import type { ChangeRequest, Delivery, Improvement, Project, Totals } from "@/lib/types";
import { validateEmail } from "@/lib/validation";
import { RequestComparison } from "./comparison";
import { CopyFailed, useCopyLink } from "./copy-link";
import { MessageThread } from "./message-thread";
import { ReplyForm } from "./reply-form";
import { ActionBar } from "./ui/action-bar";
import { Fact, Facts, Section, Toast } from "./ui/blocks";
import { Button } from "./ui/button";
import { ConfirmDialog } from "./ui/confirm-dialog";
import { Field } from "./ui/field";
import { InlineMessage, Problem, type Message } from "./ui/inline-message";
import { SidePanel, useLast } from "./ui/side-panel";
import { TextLink } from "./ui/text-link";

const emailFailed = { title: "We could not send the email", text: "Try again, or copy the link and send it yourself." };

type Shared = { project: Project; current: Totals; improvements: Improvement[]; onSeen: (r: ChangeRequest) => void };

export function RequestDetails({ request, onClose, ...shared }: Shared & { request: ChangeRequest | null; onClose: () => void }) {
  const shown = useLast(request);
  if (!shown) return null;
  const pending = shown.status === "pending";
  const mark = pending && shown.delivery?.state === "failed" ? "undelivered" as const : pending && shown.messages.at(-1)?.from === "client" ? "question" as const : null;
  return (
    <SidePanel open={request !== null} onClose={onClose} row={shown.id} title={shown.title} badges={[shown.status, ...(mark ? [mark] : [])]}>
      <Details key={shown.id} request={shown} {...shared} />
    </SidePanel>
  );
}

function statusMessage(r: ChangeRequest, email: string, answeredFirst: boolean): Message {
  const a = r.answer;
  const first = answeredFirst && "Your client answered first, so this request was not withdrawn.";
  switch (r.status) {
    case "approved": return { tone: "success", title: `Approved by ${a!.by} on ${longDateTime(a!.at)}`, text: first || `${approvedForDesigner(a!.change, r)} A copy was emailed to your client.` };
    case "declined": return { tone: "info", title: `Declined on ${longDateTime(a!.at)}`, text: sentences(a!.comment && quote(a!.comment), first) || undefined };
    case "included": return { tone: "info", title: "Included in the agreement", text: "Your client can read this and your reason in the portal. The budget and deadline did not change." };
    case "withdrawn": return { tone: "info", title: `You withdrew this request on ${longDate(r.withdrawnAt!)}`, text: sentences("Your client can no longer answer it. They still see it in the portal, without the price.", r.delivery?.by === "email" && "We told them by email.") };
  }
  const last = r.messages.at(-1);
  if (last?.from === "client") return { tone: "idea", icon: MessageCircle, title: `${last.name} asked a question`, text: "The request still waits for an answer." };
  if (r.delivery?.state === "failed") return { tone: "error", title: "Your client did not get the email", text: `${email} did not accept it. Check the address, or copy the link and send it another way.` };
  if (r.late) return { tone: "warning", title: `No answer for ${DAYS_BEFORE_REMINDER} days`, text: `You sent this on ${longDate(r.delivery!.resentAt ?? r.delivery!.sentAt)}. You can send it again, or withdraw it.` };
  return { tone: "warning", title: "Waiting for the client", text: "We will email you when there is an answer or a question." };
}

function deliveryText(d: Delivery) {
  if (d.by === "link") return `Not used. You copied the link on ${shortDate(d.sentAt)}`;
  if (d.state === "failed") return `Not delivered, ${shortDateTime(d.stateAt!)}`;
  if (d.resentAt) return `Sent again on ${shortDateTime(d.resentAt)}`;
  return d.state === "delivered" ? `Delivered on ${shortDateTime(d.stateAt!)}` : `Sent on ${shortDateTime(d.sentAt)}`;
}

function Details({ request: r, project: p, current, improvements, onSeen }: Shared & { request: ChangeRequest }) {
  const link = useCopyLink(p.portal);
  const again = useAction(sendAgainAction);
  const withdrawal = useAction(withdrawAction);
  const [confirming, setConfirming] = useState(false);
  const [outcome, setOutcome] = useState<"sent" | "answeredFirst" | null>(null);
  const status = useRef<HTMLDivElement>(null);
  const pressed = useRef(false);
  const pending = r.status === "pending";
  const byEmail = r.delivery?.by === "email";
  const undelivered = pending && r.delivery?.state === "failed";
  const idea = improvements.find((i) => i.id === r.improvementId);

  useEffect(() => onSeen(r), [r, onSeen]);

  async function withdraw() {
    pressed.current = true;
    const result = await withdrawal.run(r.id);
    if (result?.ok || result?.problem === "closed") {
      setOutcome(result.ok ? null : "answeredFirst");
      withdrawal.clear();
      withdrawal.refresh();
      status.current?.focus();
    }
  }
  async function sendAgain() {
    setOutcome(null);
    link.clear(); // The latest message is the one that shows
    if ((await again.run(r.id))?.ok) { setOutcome("sent"); again.refresh(); }
  }
  const withdrawButton = (className: string) => (
    <Button variant="quiet" className={className} busy={withdrawal.busy && "Withdrawing…"} onClick={() => { pressed.current = false; withdrawal.clear(); setConfirming(true); }}><Undo2 aria-hidden />Withdraw</Button>
  );
  const message = statusMessage(r, p.clientEmail, outcome === "answeredFirst");

  return (
    <>
        <InlineMessage ref={status} {...message} />
        {idea && <InlineMessage tone="idea" title={`From an improvement by ${idea.name}`} text={`They suggested this on ${longDate(idea.at)}.`}><TextLink href={PATHS.improvement(p.id, idea.id)}>See improvement</TextLink></InlineMessage>}
        {undelivered && <CorrectEmail id={r.id} email={p.clientEmail} />}
        {r.messages.length > 0 && <Questions request={r} />}
        <Facts>
          <Fact wide label="What was asked">{quote(r.clientMessage)}</Fact>
          <Fact wide label="Reason">{r.reason}</Fact>
          <Fact label="Date received">{shortDate(r.receivedOn)}</Fact>
          <Fact label="Decision">{r.scope === "in" ? "In scope" : "Out of scope"}</Fact>
          <Fact label="Cost">{money(r.cost, p.currency)}{r.hours !== null && ` for ${hoursText(r.hours)}`}</Fact>
          <Fact label="Extra days">{r.extraDays}</Fact>
          {r.delivery && r.status !== "withdrawn" && <Fact wide label="Email">{deliveryText(r.delivery)}</Fact>}
        </Facts>
        {r.answer ? <RequestComparison state={r.status === "declined" ? "declined" : "approved"} change={r.answer.change} price={r} />
          : pending && <RequestComparison state="waiting" change={previewChange(current, r, p.currency)} price={r} />}

        <Problem problem={again.problem} messages={{ notSent: emailFailed, failed: emailFailed }} />
        <Problem problem={withdrawal.problem} messages={{ failed: { title: "We could not withdraw this request", text: "It is still waiting for the client. Try again." } }} />
        <CopyFailed link={link} text="Select it and copy it yourself. Your request is saved." />
        <Toast text={link.copied ? "Link copied" : outcome === "sent" && !again.busy ? "Email sent again" : null} />

        {pending && (
          <>
            <ActionBar className="max-md:flex-row">
              <Button variant="outline" onClick={sendAgain} busy={again.busy && "Sending…"}><Send aria-hidden className="max-md:hidden" />{byEmail ? "Send again" : "Send by email"}</Button>
              <Button variant="outline" onClick={() => { setOutcome(null); link.copy(); }}><Copy aria-hidden className="max-md:hidden" />Copy link</Button>
              {withdrawButton("max-md:hidden")}
            </ActionBar>
            {withdrawButton("md:hidden")}
          </>
        )}
        {(r.status === "declined" || r.status === "withdrawn") && p.state === "active" && <Button variant="outline" asChild className="md:w-fit"><Link href={PATHS.copy(p.id, r.id)}><Copy aria-hidden />Start from a copy</Link></Button>}
      <ConfirmDialog
        open={confirming} onOpenChange={setConfirming} scene="bye" on="blush"
        title="Withdraw this request?"
        text={byEmail ? "Your client will no longer be able to answer it, and we will tell them by email. This cannot be undone." : "Your client will no longer be able to answer it. You shared the link yourself, so let them know. This cannot be undone."}
        cancel="Keep request" confirm="Withdraw request" danger onConfirm={withdraw}
        onClosed={() => { if (pressed.current) status.current?.focus(); return pressed.current; }}
      />
    </>
  );
}

function CorrectEmail({ id, email }: { id: string; email: string }) {
  const f = useForm({ id: "client", initial: { email }, validate: validateEmail, action: (values) => correctClientEmailAction(values, id), onOk: () => f.refresh() });
  return (
    <form {...f.form} className="flex flex-col items-start gap-4">
      <Field label="Client’s email" type="email" autoComplete="off" {...f.field("email")} />
      <Problem problem={f.problem} messages={{ notSent: emailFailed, failed: emailFailed }} />
      <Button type="submit" busy={f.busy && "Sending…"}><Send aria-hidden />Save and send again</Button>
    </form>
  );
}

function Questions({ request: r }: { request: ChangeRequest }) {
  const [sent, setSent] = useState(false);
  const asker = r.messages.findLast((m) => m.from === "client")?.name ?? "Your client";
  const waiting = r.status === "pending" && r.messages.at(-1)?.from === "client";
  return (
    <Section as="h3" title="Questions">
      <MessageThread messages={r.messages} reader="designer" />
      {waiting && <ReplyForm id="answer" to={asker} action={(values) => replyAction(values, r.id)} onSent={() => setSent(true)} closed={{ title: "Your client answered first", text: "Close this panel and open it again to see the answer." }} />}
      <Toast text={sent && !waiting ? "Reply sent" : null} />
    </Section>
  );
}
