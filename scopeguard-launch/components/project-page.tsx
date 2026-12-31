"use client";

import { Archive, Lock, Pencil, Plus } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { markImprovementSeenAction, markSeenAction } from "@/app/actions/work";
import { useNotice } from "@/hooks/use-notice";
import { PATHS } from "@/lib/site";
import { compareProject, longDate, priceLine, quote, shortDate } from "@/lib/text";
import type { ChangeRequest, DateText, Improvement } from "@/lib/types";
import type { ProjectPageData } from "@/server/projects";
import { Agreement } from "./agreement";
import { Mini, Portrait } from "./art";
import { BIG_TILE, ClientTile } from "./client-tile";
import { ComparisonPanel } from "./comparison";
import { DeleteProject } from "./delete-project";
import { useRecord } from "./download-record";
import { ImprovementDetails } from "./improvement-details";
import { AppPage, HOME } from "./page-shell";
import { PortalCard } from "./portal-card";
import { RequestDetails } from "./request-details";
import { ActionBar } from "./ui/action-bar";
import { EmptyState, Rows, Section } from "./ui/blocks";
import { Button } from "./ui/button";
import { InlineMessage, type Message } from "./ui/inline-message";
import { ListRow } from "./ui/list-row";
import { StatusBadge, StatusTile } from "./ui/status-badge";
import { TextLink } from "./ui/text-link";

type RowProps = { seen: boolean; open: () => void };

function RequestRow({ request: r, currency, canEdit, seen, open }: RowProps & { request: ChangeRequest; currency: string; canEdit: boolean }) {
  const draft = r.status === "draft";
  const mark = r.mark && (r.mark === "undelivered" || !seen) ? r.mark : null;
  return (
    <ListRow
      lead={<StatusTile status={r.status} />} badges={<>{mark && <StatusBadge status={mark} />}<span className="md:w-row-status"><StatusBadge status={r.status} /></span></>}
      href={draft && canEdit ? PATHS.draft(r.projectId, r.id) : undefined} opens={draft ? undefined : { id: r.id, open }}
    >
      <span className="block text-body font-semibold wrap-break-word">{r.title}</span>
      <span className="block text-small text-muted-foreground">{draft ? `Draft, saved ${shortDate(r.savedAt)}` : priceLine(r, currency)}</span>
    </ListRow>
  );
}

const ImprovementRow = ({ improvement: i, seen, open }: RowProps & { improvement: Improvement }) => (
  <ListRow lead={<Portrait of="client" className="size-10 md:size-11" />} badges={<span className="md:w-row-status"><StatusBadge status={i.status === "new" && seen ? "open" : i.status} /></span>} opens={{ id: i.id, open }}>
    <span className="flex flex-col gap-1.5">
      <span className="w-fit max-w-full rounded-panel rounded-tl-check bg-blush-subtle px-4 py-2.5 text-body font-medium wrap-break-word"><span className="line-clamp-3">{quote(i.text)}</span></span>
      <span className="text-small text-muted-foreground">{i.name}, {shortDate(i.at)}</span>
    </span>
  </ListRow>
);

export function ProjectPage({ data, today }: { data: ProjectPageData; today: DateText }) {
  const { project: p, requests, improvements, current } = data;
  const notice = useNotice();
  const includedId = useNotice("included");
  const params = useSearchParams();
  const [seen, setSeen] = useState<string[]>([]);
  const record = useRecord(p, "The record is safe.");
  const shownRequest = requests.find((r) => r.id === params.get("request") && r.status !== "draft") ?? null;
  const shownIdea = improvements.find((i) => i.id === params.get("improvement")) ?? null;

  // The address changes too, so that Back closes the panel and the link can be shared between devices.
  const show = (path: string) => history.pushState(null, "", path);
  const close = () => show(PATHS.project(p.id));
  function markSeen(id: string, unseen: boolean, action: typeof markSeenAction) {
    if (!unseen || seen.includes(id)) return;
    setSeen((ids) => [...ids, id]);
    action(id).catch(() => {}); // The mark simply comes back next time
  }

  const active = p.state === "active";
  const included = requests.find((r) => r.id === includedId);
  const fresh = improvements.find((i) => i.status === "new" && !seen.includes(i.id));
  const justSaved = notice === "saved";
  const second = p.lockedOn
    ? <Button variant="outline" asChild><Link href={PATHS.closeProject(p.id)}>Close project</Link></Button>
    : <Button variant="outline" asChild><Link href={PATHS.editProject(p.id)}><Pencil aria-hidden />Edit project</Link></Button>;

  const message = ((): Message | null => {
    if (notice === "restored" || notice === "restoredTold") {
      const waiting = notice === "restoredTold" && requests.find((r) => r.status === "pending");
      return { tone: "success", title: "Project restored", text: `The client portal works again, with the same link.${waiting ? ` We told ${p.client} that ${quote(waiting.title)} still needs an answer.` : ""}` };
    }
    if (p.state === "closed") return { tone: "info", icon: Archive, title: `This project was closed on ${longDate(p.closedAt!)}`, text: "Nothing in it can be changed. It does not count toward your plan." };
    if (p.state === "readonly") return { tone: "info", icon: Lock, title: "This project is read-only", text: "Your free plan has one active project. Close or delete that project, or upgrade, to change this one. Your client can still use the portal." };
    if (included) return { tone: "success", title: "Marked as included", text: `Your client can read ${quote(included.title)} and your reason in the portal. The budget and deadline stay the same.` };
    if (justSaved) return { tone: "success", title: "Project saved", text: `Copy the portal link and share it with ${p.client} when you are ready. We have not sent anything.` };
    if (notice === "changed") return { tone: "success", title: "Changes saved" };
    return null;
  })();
  const markIdea = (i: Improvement) => markSeen(i.id, i.status === "new", markImprovementSeenAction);
  const markRequest = (r: ChangeRequest) => markSeen(r.id, r.mark === "question" || r.mark === "answer", markSeenAction);

  return (
    <AppPage
      title={p.name} text={p.client} crumbs={[HOME, { label: p.name }]} avatar={<ClientTile projectId={p.id} client={p.client} className={BIG_TILE} />}
      band={<ComparisonPanel {...compareProject(p, current, p.state === "closed" ? "Final" : "Current")} sideBySide />}
      actions={ // On a phone the main button is in the fixed bar, and the other one is at the end of the page.
        <>
          {active && <span className="contents max-md:hidden">{second}</span>}
          <ActionBar>
            {active ? <Button variant={justSaved ? "outline" : "primary"} asChild><Link href={PATHS.newRequest(p.id)}><Plus aria-hidden />New request</Link></Button>
              : p.state === "closed" ? record.button()
              : <Button asChild><Link href={PATHS.plans}>See plans</Link></Button>}
          </ActionBar>
        </>
      }
    >
      {record.problem}
      {message && <InlineMessage announce={message.tone === "success"} {...message} />}
      {fresh && <InlineMessage tone="idea" title={`${fresh.name} suggested an improvement`} text={<span className="line-clamp-3">{quote(fresh.text)}</span>}><TextLink onClick={() => show(PATHS.improvement(p.id, fresh.id))}>See improvement</TextLink></InlineMessage>}
      <PortalCard href={p.portal} closed={p.state === "closed"} next={justSaved} />
      <div className="list-and-side">
        <div className="flex min-w-0 flex-col gap-6">
          <Section card title="Requests" className="gap-2">
            {requests.length
              ? <Rows>{requests.map((r) => <RequestRow key={r.id} request={r} currency={p.currency} canEdit={active} seen={seen.includes(r.id)} open={() => show(PATHS.request(p.id, r.id))} />)}</Rows>
              : <EmptyState as="h3" title="No requests yet" text={active ? "When your client asks for something new, add it here." : "Nothing was added to the original agreement."} />}
          </Section>
          <Section card title="Improvements" className="gap-2">
            {improvements.length
              ? <Rows>{improvements.map((i) => <ImprovementRow key={i.id} improvement={i} seen={seen.includes(i.id)} open={() => show(PATHS.improvement(p.id, i.id))} />)}</Rows>
              : <div className="flex items-center gap-4"><Mini name="idea" className="h-14" /><p className="min-w-0 text-body text-muted-foreground">{p.state === "closed" ? "Your client suggested no improvements." : "Nothing yet. Your client can suggest improvements in the portal."}</p></div>}
          </Section>
        </div>
        <Agreement project={p} />
      </div>
      {active && <div className="flex flex-col md:hidden">{second}</div>}
      <DeleteProject data={data} today={today} />
      <RequestDetails request={shownRequest} project={p} current={current} improvements={improvements} onClose={close} onSeen={markRequest} />
      <ImprovementDetails improvement={shownIdea} project={p} requests={requests} onClose={close} onSeen={markIdea} />
    </AppPage>
  );
}
