"use client";

import type { ReactNode } from "react";
import { Archive, Lightbulb, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useNotice } from "@/hooks/use-notice";
import { PATHS } from "@/lib/site";
import { compareProject, longDate, money, plural, priceLine, priceSummary, quote, shortDate, shortDateTime, type BadgeKind } from "@/lib/text";
import type { PortalData, PortalEvent, PortalRequest } from "@/server/portal";
import { Agreement } from "./agreement";
import { Portrait, Scene } from "./art";
import { ComparisonPanel } from "./comparison";
import { MessageThread } from "./message-thread";
import { ClientPage } from "./page-shell";
import { MailLink, portalFoot, viewingAs } from "./portal-parts";
import { ActionBar } from "./ui/action-bar";
import { Card, Section } from "./ui/blocks";
import { Button } from "./ui/button";
import { InlineMessage, type Message } from "./ui/inline-message";
import { StatusBadge, StatusTile } from "./ui/status-badge";
import { TextLink } from "./ui/text-link";

const badgeOf = (r: PortalRequest): BadgeKind => (r.status === "pending" ? "toAnswer" : r.status);

/** One request that needs an answer, above everything else. */
function WaitingCard({ request: r, data: d, first }: { request: PortalRequest; data: PortalData; first: boolean }) {
  return (
    <section aria-label={`Needs your answer: ${r.title}`} className="flex flex-col gap-4 rounded-card bg-butter p-5 md:flex-row md:items-center md:gap-7 md:px-7 md:py-0">
      {first && <Scene name="wait" className="h-30 self-end max-md:hidden" />}
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1 md:py-7">
        <StatusBadge status="toAnswer" plain />
        <h2 className="pt-1 text-heading font-semibold wrap-break-word">{r.title}</h2>
        <p className="text-body">{priceSummary(r.price!, d.currency)}</p>
        {r.suggested && <p className="text-small">From your improvement of {longDate(r.suggested.at)}</p>}
      </div>
      <Button asChild><Link href={PATHS.portalRequest(d.token, r.id)}>See request and answer</Link></Button>
    </section>
  );
}

type EventProps = { lead: ReactNode; when: string; title: string; badge: BadgeKind; children?: ReactNode };
const Event = ({ lead, when, title, badge, children }: EventProps) => (
  <li className="group flex gap-3 md:gap-5">
    <div aria-hidden className="flex shrink-0 flex-col items-center gap-2">{lead}<span className="w-0.5 flex-1 rounded-full bg-border group-last:hidden" /></div>
    <div className="flex min-w-0 flex-1 flex-col gap-1 pb-8 group-last:pb-0">
      <p className="text-small text-muted-foreground">{when}</p>
      <div className="flex flex-col items-start gap-2 md:flex-row md:justify-between md:gap-4"><h3 className="min-w-0 text-heading font-semibold wrap-break-word">{title}</h3><StatusBadge status={badge} /></div>
      {children}
    </div>
  </li>
);
const Small = ({ children }: { children: ReactNode }) => <p className="text-small wrap-break-word text-muted-foreground">{children}</p>;

function RequestEvent({ request: r, data: d }: { request: PortalRequest; data: PortalData }) {
  const { answer: a, suggested } = r;
  const included = r.status === "included";
  const questions = r.messages.filter((m) => m.from === "client").length;
  const text = r.status === "withdrawn" ? `${d.business} withdrew this request. You do not need to do anything.` : included ? "No extra cost, no extra days" : priceLine(r.price!, d.currency);
  return (
    <Event lead={<StatusTile status={badgeOf(r)} className="size-9 md:size-11" />} when={shortDate(r.at)} title={r.title} badge={badgeOf(r)}>
      <p className="text-body">{text}</p>
      {r.status !== "withdrawn" && !a && r.reason && <Small>{included ? "Why it is included" : "Why it is extra"}: {r.reason}</Small>}
      {suggested && <Small>{suggested.name} suggested this on {shortDate(suggested.at)}{suggested.text === r.clientMessage ? "." : `: ${quote(suggested.text)}`}</Small>}
      {a && r.status === "approved" && <Small>Approved by {a.by} on {shortDateTime(a.at)}. Budget {money(a.change.before.budget, d.currency)} to {money(a.change.after.budget, d.currency)}.</Small>}
      {a && r.status === "declined" && <Small>Declined on {shortDateTime(a.at)}. The budget and deadline stayed the same.</Small>}
      {a?.comment && <p className="text-body wrap-break-word">Your comment: {quote(a.comment)}</p>}
      {questions > 0 && r.status !== "withdrawn" && <Small>{plural(questions, "question")}{r.messages.some((m) => m.from === "designer") ? ", with a reply" : ""}</Small>}
      <TextLink href={PATHS.portalRequest(d.token, r.id)}>See request<span className="sr-only">: {r.title}</span></TextLink>
    </Event>
  );
}

function HistoryEvent({ event: e, data: d }: { event: PortalEvent; data: PortalData }) {
  if (e.kind === "request") return <RequestEvent request={e.request} data={d} />;
  if (e.kind === "idea") {
    const { name, text, status, reply } = e.idea;
    return (
      <Event lead={<Portrait of="client" className="size-9 md:size-11" />} when={`${shortDate(e.at)}, ${name}`} title="Improvement" badge={status}>
        <p className="text-body wrap-break-word whitespace-pre-line">{quote(text)}</p>
        {reply && <div className="pt-2"><MessageThread messages={[reply]} reader="client" /></div>}
      </Event>
    );
  }
  const [title, text] = {
    created: ["Project created", `${d.business} saved what you agreed.`],
    changed: ["Agreement changed", `${d.business} changed the agreement. This page shows the newest version.`],
    closed: ["Project closed", `The final budget is ${money(d.current.budget, d.currency)} and the final deadline is ${longDate(d.current.deadline)}.`],
  }[e.kind];
  const badge = e.kind === "closed" ? "closed" : "agreement";
  return <Event lead={<StatusTile status={badge} className="size-9 md:size-11" />} when={shortDate(e.at)} title={title} badge={badge}><p className="text-body">{text}</p></Event>;
}

/** The client's page for the whole project. `back` is set when the designer looks at it. */
export function PortalPage({ data: d, back }: { data: PortalData; back?: string }) {
  const sent = useNotice() === "sent";
  const replyId = useNotice("reply");
  const closed = d.closedAt !== null;
  const replied = d.history.some((e) => e.kind === "idea" && e.id === replyId && e.idea.reply);
  const waiting = back || closed ? [] : d.history.flatMap((e) => (e.kind === "request" && e.request.status === "pending" ? [e.request] : []));
  const onlyStart = d.history.every((e) => e.kind === "created" || e.kind === "changed");

  const message = ((): Message | null => {
    if (back) return viewingAs(d.business, "Your client also sees buttons to answer and to suggest improvements.", back);
    if (d.closedAt) return { tone: "info", icon: Archive, title: `This project was closed on ${longDate(d.closedAt)}`, text: `You can still read everything here. To ask for something new, email ${d.business}.` };
    if (sent) return { tone: "success", title: "Your improvement was sent", text: `${d.business} will reply here, and we will email ${d.client}. Nothing changes until you approve a price.` };
    if (replied) return { tone: "info", icon: MessageCircle, title: `${d.business} replied to your improvement`, text: "Read the reply in the history below." };
    return null;
  })();

  return (
    <ClientPage
      width="page" title={d.project} text={`From ${d.business}, for ${d.client}`} scene={closed ? "done" : "yes"}
      avatar={<Portrait of="designer" className="size-13 md:size-18" />} foot={portalFoot(d.business)}
    >
      {message && <InlineMessage announce={sent} {...message} />}
      {waiting.map((r, i) => <WaitingCard key={r.id} request={r} data={d} first={i === 0} />)}
      <Card><ComparisonPanel {...compareProject({ agreedBudget: d.original.budget, agreedDeadline: d.original.deadline, currency: d.currency }, d.current, closed ? "Final" : "Current")} sideBySide /></Card>
      <div className="list-and-side">
        <Section card title="History" className="gap-6">
          <ol className="flex flex-col">{d.history.map((e) => <HistoryEvent key={e.id} event={e} data={d} />)}</ol>
          {onlyStart && <Small>Requests, answers and improvements will be added here.</Small>}
        </Section>
        <div className="flex min-w-0 flex-col gap-6">
          {!closed && (
            <Card className="max-lg:order-1">
              <div className="flex flex-col gap-1">
                <h2 className="text-heading font-semibold">Want to add or change something?</h2>
                <p className="text-body text-muted-foreground">{d.business} will reply, or send you a price first. Nothing costs more until you approve it.</p>
              </div>
              {!back && <ActionBar className="md:*:flex-1"><Button variant={waiting.length ? "outline" : "primary"} asChild><Link href={PATHS.suggest(d.token)}><Lightbulb aria-hidden />Suggest an improvement</Link></Button></ActionBar>}
            </Card>
          )}
          <Agreement project={d} />
          <div className="max-lg:order-2"><MailLink to={d} /></div>
        </div>
      </div>
    </ClientPage>
  );
}
