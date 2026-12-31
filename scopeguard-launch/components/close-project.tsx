"use client";

import { Lightbulb } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { closeProjectAction } from "@/app/actions/work";
import { useAction } from "@/hooks/use-action";
import { PATHS } from "@/lib/site";
import { compareProject, longDate, money, priceLine, quote, shortDate, shortDateTime } from "@/lib/text";
import type { ChangeRequest } from "@/lib/types";
import type { ProjectPageData } from "@/server/projects";
import { Portrait } from "./art";
import { ComparisonPanel } from "./comparison";
import { useRecord } from "./download-record";
import { AppPage, HOME } from "./page-shell";
import { ActionBar } from "./ui/action-bar";
import { Card, EmptyState, Rows, Section } from "./ui/blocks";
import { Button, Buttons } from "./ui/button";
import { ConfirmDialog } from "./ui/confirm-dialog";
import { InlineMessage, Problem } from "./ui/inline-message";
import { StatusBadge, StatusTile } from "./ui/status-badge";
import { TextLink } from "./ui/text-link";

function answerLine(r: ChangeRequest) {
  if (r.answer) return `${r.answer.by ?? "Your client"}, ${shortDateTime(r.answer.at)}`;
  if (r.status === "pending") return `Sent ${shortDate(r.delivery!.sentAt)}`;
  return r.status === "withdrawn" ? `Withdrawn ${shortDate(r.withdrawnAt!)}` : "No answer needed";
}

const Line = ({ lead, badge, children }: { lead: ReactNode; badge: ReactNode; children: ReactNode }) => (
  <li className="flex items-start gap-4 py-4 md:items-center">
    {lead}
    <div className="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-4"><div className="min-w-0">{children}</div>{badge}</div>
  </li>
);

export function CloseProject({ data: { project: p, requests: all, improvements, current } }: { data: ProjectPageData }) {
  const router = useRouter();
  const close = useAction(closeProjectAction);
  const record = useRecord(p, "Your project is closed and the record is safe.");
  const [confirming, setConfirming] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const closed = p.state === "closed";
  const [wasOpen] = useState(!closed);
  useEffect(() => { if (closed && wasOpen) heading.current?.focus(); }, [closed, wasOpen]);

  const requests = all.filter((r) => r.status !== "draft");
  const drafts = all.length - requests.length;
  const allWaiting = requests.filter((r) => r.status === "pending");
  const [waiting] = allWaiting;
  const unanswered = improvements.filter((i) => i.status === "new" || i.status === "open" || (i.status === "draft" && !i.reply));
  const title = closed ? `${p.name} is closed` : "Close project";

  return (
    <AppPage
      title={title} titleRef={heading} scene={closed ? "yes" : "done"}
      text={closed ? `The final budget is ${money(current.budget, p.currency)} and the final deadline is ${longDate(current.deadline)}.` : `Check the final figures for ${p.name}, ${p.client}.`}
      crumbs={[HOME, { label: p.name, href: PATHS.project(p.id) }, { label: closed ? "Closed" : "Close project" }]}
    >
      {closed && (
        <>
          {record.problem}
          <InlineMessage tone="success" title="You can now invoice your client" text="We do not send invoices or take payments. Use the record to show what was agreed. Your client can still read the portal." />
          <Buttons>{record.button("Download record", "primary")}<Button variant="outline" asChild><Link href={PATHS.dashboard}>Go to dashboard</Link></Button></Buttons>
        </>
      )}
      {!closed && waiting && <InlineMessage tone="warning" title={allWaiting.length === 1 ? "One request is still waiting" : `${allWaiting.length} requests are still waiting`} text={`Wait for your client’s answer to ${waiting.title}, or withdraw it. Then you can close the project.`} />}
      {!closed && unanswered.length > 0 && (
        <InlineMessage tone="warning" icon={Lightbulb} title={unanswered.length === 1 ? "One improvement has no reply yet" : `${unanswered.length} improvements have no reply yet`} text="You can still close the project. Your client may be waiting for an answer.">
          <TextLink href={PATHS.improvement(p.id, unanswered[0].id)}>See improvement</TextLink>
        </InlineMessage>
      )}
      {!closed && drafts > 0 && <InlineMessage tone="info" title={drafts === 1 ? "You have a draft in this project" : `You have ${drafts} drafts in this project`} text="Drafts are deleted when you close it. Your client has not seen them." />}
      <Problem problem={close.problem} messages={{
        waiting: { title: "A request is still waiting", text: "Your client has not answered it yet. Load this page again to see it." },
        locked: { title: "This project is already closed or read-only", text: "Go back to the project to see it." },
        failed: { title: "We could not close this project", text: "It is still open, and nothing has changed. Try again." },
      }} />
      <Card><ComparisonPanel {...compareProject(p, current, "Final")} sideBySide /></Card>
      <Section card title="Requests and answers" className="gap-2">
        {requests.length ? (
          <Rows>
            {requests.map((r) => (
              <Line key={r.id} lead={<StatusTile status={r.status} />} badge={<StatusBadge status={r.status} />}>
                <h3 className="text-body font-semibold wrap-break-word">{r.title}</h3>
                <p className="text-small text-muted-foreground">{priceLine(r, p.currency)}</p>
                <p className="text-small wrap-break-word text-muted-foreground">{answerLine(r)}</p>
              </Line>
            ))}
          </Rows>
        ) : <EmptyState as="h3" title="No requests" text="Nothing was added to the original agreement." />}
      </Section>
      {improvements.length > 0 && (
        <Section card title="Improvements" className="gap-2">
          <Rows>
            {improvements.map((i) => (
              <Line key={i.id} lead={<Portrait of="client" className="size-11" />} badge={<StatusBadge status={i.status === "new" ? "open" : i.status} />}>
                <p className="text-body wrap-break-word">{quote(i.text)}</p>
                <p className="text-small text-muted-foreground">{i.name}, {shortDate(i.at)}</p>
              </Line>
            ))}
          </Rows>
        </Section>
      )}
      {!closed && (
        <ActionBar>
          {waiting ? <Button asChild><Link href={PATHS.request(p.id, waiting.id)}>See request</Link></Button> : <Button busy={close.busy && "Closing…"} onClick={() => { close.clear(); setConfirming(true); }}>Close project</Button>}
          <Button variant="quiet" className="max-md:hidden" asChild><Link href={PATHS.project(p.id)}>Back to project</Link></Button>
        </ActionBar>
      )}
      <ConfirmDialog
        open={confirming} onOpenChange={setConfirming} scene="done" on="sky" title={`Close ${p.name}?`} cancel="Keep open" confirm="Close project"
        text="You will not be able to add or change requests. Your client can still read the portal, but cannot suggest improvements. The project no longer counts toward your plan."
        onConfirm={async () => { if ((await close.run(p.id))?.ok) router.refresh(); }}
      />
    </AppPage>
  );
}
