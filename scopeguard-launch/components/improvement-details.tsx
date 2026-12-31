"use client";

import { useEffect, useState } from "react";
import { Archive, Lock, Pencil } from "lucide-react";
import Link from "next/link";
import { replyToImprovementAction } from "@/app/actions/work";
import { PATHS } from "@/lib/site";
import { extraDaysText, longDate, longDateTime, money, quote, shortDate } from "@/lib/text";
import type { ChangeRequest, Improvement, Project } from "@/lib/types";
import { MessageThread } from "./message-thread";
import { ReplyForm } from "./reply-form";
import { ActionBar } from "./ui/action-bar";
import { Fact, Facts, Section, Toast } from "./ui/blocks";
import { Button } from "./ui/button";
import { InlineMessage, type Message } from "./ui/inline-message";
import { SidePanel, useLast } from "./ui/side-panel";
import { TextLink } from "./ui/text-link";

type Shared = { project: Project; requests: ChangeRequest[]; onSeen: (i: Improvement) => void };

export function ImprovementDetails({ improvement, onClose, ...shared }: Shared & { improvement: Improvement | null; onClose: () => void }) {
  const shown = useLast(improvement);
  // Opening it is reading it, so it is never "New" in here.
  return shown && (
    <SidePanel open={improvement !== null} onClose={onClose} row={shown.id} title="Improvement" badges={[shown.status === "new" ? "open" : shown.status]}>
      <Details key={shown.id} improvement={shown} {...shared} />
    </SidePanel>
  );
}

/** What came of it: the request that answers this improvement, or why it cannot become one now. */
function statusMessage(i: Improvement, p: Project, r: ChangeRequest | undefined): Message | null {
  const price = r && `${money(r.cost, p.currency)} and ${extraDaysText(r.extraDays)}`;
  switch (r?.status) {
    case "draft": return { tone: "info", icon: Pencil, title: "You started a request from this", text: "Your client has not seen it, and still sees “Seen”." };
    case "included": return { tone: "success", title: "Included in the agreement", text: `${i.name} was told by email, and can read your reason in the portal.` };
    case "pending": return { tone: "warning", title: "Waiting for the client", text: `You sent ${r.title} for ${price} on ${longDate(r.delivery!.sentAt)}.` };
    case "approved": return { tone: "success", title: `Approved by ${r.answer!.by} on ${longDateTime(r.answer!.at)}`, text: `${r.title}, ${price}.` };
    case "declined": return { tone: "info", title: `Declined on ${longDateTime(r.answer!.at)}`, text: r.answer!.comment ? quote(r.answer!.comment) : undefined };
    case "withdrawn": return { tone: "info", title: `You withdrew the request on ${longDate(r.withdrawnAt!)}`, text: "Start from a copy of it to send a new price." };
  }
  if (p.state === "closed") return { tone: "info", icon: Archive, title: `This project was closed on ${longDate(p.closedAt!)}`, text: "Nothing in it can be changed." };
  if (p.state === "readonly") return { tone: "info", icon: Lock, title: "This project is read-only", text: "You can reply. To send a price, make this project active or upgrade.", children: <TextLink href={PATHS.plans}>See plans</TextLink> };
  return null;
}

function Details({ improvement: i, project: p, requests, onSeen }: Shared & { improvement: Improvement }) {
  const [sent, setSent] = useState(false);
  useEffect(() => onSeen(i), [i, onSeen]);
  const request = requests.find((r) => r.id === i.requestId);
  const message = statusMessage(i, p, request);
  const draft = request?.status === "draft";
  const canReview = p.state === "active" && !request;
  const canReply = p.state !== "closed" && !i.reply && (!request || draft);
  return (
    <>
      {message && <InlineMessage {...message} />}
      <Facts>
        <Fact wide label={`What ${i.name} wrote`}>{quote(i.text)}</Fact>
        <Fact label="From">{i.name}</Fact>
        <Fact label="Sent">{shortDate(i.at)}</Fact>
      </Facts>
      {request && (!draft || p.state === "active") && <Button variant="outline" asChild className="md:w-fit"><Link href={draft ? PATHS.draft(p.id, request.id) : PATHS.request(p.id, request.id)}>{draft ? "Open draft" : "See request"}</Link></Button>}
      {i.reply && <Section as="h3" title="Your reply"><MessageThread messages={[i.reply]} reader="designer" /></Section>}
      <Toast text={sent && i.reply ? "Reply sent" : null} />
      {canReview && (
        <Section as="h3" title="Is it extra work, or in the agreement?" className="gap-2">
          <p className="text-body text-muted-foreground">Compare it with what you agreed. Then mark it as included, or send your client a price.</p>
          <ActionBar><Button asChild><Link href={PATHS.reviewImprovement(p.id, i.id)}>Review as a request</Link></Button></ActionBar>
        </Section>
      )}
      {canReply && (
        <Section as="h3" title={canReview ? "Or just reply" : "Reply"}>
          <ReplyForm id="improvement" to={i.name} quiet action={(values) => replyToImprovementAction(values, i.id)} onSent={() => setSent(true)} closed={{ title: "You can no longer reply to this", text: "It has a reply already, or the project is closed. Close this panel and open it again." }} />
        </Section>
      )}
    </>
  );
}
