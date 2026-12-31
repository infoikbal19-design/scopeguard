import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PATHS } from "@/lib/site";
import { longDate, money, plural, shortDate, type BadgeKind } from "@/lib/text";
import { cn } from "@/lib/utils";
import type { ProjectList, ProjectSummary } from "@/server/projects";
import { ClientTile } from "./client-tile";
import { DeletedProjects, JustDeleted } from "./deleted-projects";
import { NewProject } from "./new-project";
import { AppPage } from "./page-shell";
import { EmptyState } from "./ui/blocks";
import { InlineMessage } from "./ui/inline-message";
import { Badge, StatusBadge } from "./ui/status-badge";
import { Tabs } from "./ui/tabs";
import { TextLink } from "./ui/text-link";

/** What the designer should know about a project, most important first. `fresh` is something that they have not seen. */
export function projectNews(p: ProjectSummary): { text: string; status?: BadgeKind; fresh?: boolean } {
  if (p.state === "closed") return { text: `Closed ${shortDate(p.closedAt!)}` };
  if (p.state === "readonly") return { text: "Read-only", status: "readonly" };
  const news = ([[p.improvements, "improvement", "new"], [p.questions, "question", "question"], [p.answers, "answer", "answer"]] as const).filter(([n]) => n > 0);
  const [first] = news;
  if (news.length > 1) return { text: plural(news.reduce((sum, [n]) => sum + n, 0), "new update"), status: "question", fresh: true };
  if (first) return { text: plural(first[0], `new ${first[1]}`), status: first[2], fresh: true };
  if (p.undelivered) return { text: `${p.undelivered} not delivered`, status: "undelivered" };
  if (p.waiting) return { text: `${p.waiting} waiting for client`, status: "pending" };
  return { text: p.sent ? "Nothing waiting" : "No requests yet" };
}

const Figure = ({ label, value }: { label: string; value: string }) => (
  <div className="md:w-row-figure md:shrink-0"><dt className="text-small text-muted-foreground">{label}</dt><dd className="text-heading font-semibold whitespace-nowrap tabular-nums">{value}</dd></div>
);

function ProjectRow({ project: p }: { project: ProjectSummary }) {
  const { text, status, fresh } = projectNews(p);
  const kind = p.state === "closed" ? "Final" : "Current";
  return (
    <li>
      <Link href={PATHS.project(p.id)} className={cn("focus-ring group flex items-center gap-4 rounded-card border bg-card p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-slip md:px-7 md:py-6", fresh ? "border-blush inset-ring-1 inset-ring-blush" : "border-border")}>
        <div className="flex min-w-0 flex-1 flex-col gap-4 md:flex-row md:items-center md:gap-5">
          <div className="flex min-w-0 items-center gap-3.5 md:flex-1 md:gap-5">
            <ClientTile projectId={p.id} client={p.client} className="size-13 text-title md:size-15 md:text-display" />
            <div className="min-w-0 flex-1">
              <h2 className="text-heading font-semibold wrap-break-word">{p.name}</h2>
              <p className="text-small wrap-break-word text-muted-foreground">{p.client}</p>
            </div>
          </div>
          <dl className="flex flex-wrap gap-x-6 gap-y-2 md:gap-x-5">
            <Figure label={`${kind} budget`} value={money(p.totals.budget, p.currency)} />
            <Figure label={`${kind} deadline`} value={shortDate(p.totals.deadline)} />
          </dl>
          <div className="md:w-row-news md:shrink-0">{status ? <StatusBadge status={status}>{text}</StatusBadge> : <Badge>{text}</Badge>}</div>
        </div>
        <ChevronRight aria-hidden className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
      </Link>
    </li>
  );
}

export type DashboardTab = "open" | "closed" | "deleted";
type Props = { list: ProjectList; tab: DashboardTab; free: boolean; /** Set while a renewal is failing. */ payBy: string | null; /** They tried to go past the limit. */ limitReached: boolean };

export function Dashboard({ list: { open, closed, deleted, plan }, tab, free, payBy, limitReached }: Props) {
  const none = !open.length && !closed.length && !deleted.length;
  const limits = { limit: plan.limit, free, active: open.find((p) => p.state === "active") ?? null };
  const button = <NewProject {...limits} canCreate={plan.canCreate} startOpen={limitReached} />;
  const shown = tab === "closed" ? closed : open;
  const text = none ? (free ? "Your free plan is ready. You can have one active project at a time." : "Your paid plan is ready.")
    : tab === "deleted" ? "You can restore a deleted project for 30 days." : "Current budgets and deadlines include approved extra work.";
  return (
    <AppPage title="Projects" text={text} scene="team">
      {payBy && <InlineMessage tone="error" title="Your payment did not go through" text={`Update your card by ${longDate(payBy)} to keep the paid plan.`}><TextLink href={PATHS.plans}>Update card</TextLink></InlineMessage>}
      {open.some((p) => p.state === "readonly") && <InlineMessage tone="info" title="You are on the free plan" text="One project is active. The others are read-only."><TextLink href={PATHS.plans}>See plans</TextLink></InlineMessage>}
      <JustDeleted projects={deleted} plan={limits} />
      {none ? <EmptyState title="No projects yet" text="Add what you agreed with your client. Then you can compare each new request with it.">{button}</EmptyState> : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Tabs label="Projects" tabs={[
              { name: `Open (${open.length})`, href: PATHS.dashboard, on: tab === "open" },
              { name: `Closed (${closed.length})`, href: PATHS.closedProjects, on: tab === "closed" },
              ...(deleted.length ? [{ name: `Deleted (${deleted.length})`, href: PATHS.deletedProjects, on: tab === "deleted" }] : []),
            ]} />
            {button}
          </div>
          {tab === "deleted" ? <DeletedProjects projects={deleted} plan={limits} />
            : shown.length ? <ul className="flex flex-col gap-4">{shown.map((p) => <ProjectRow key={p.id} project={p} />)}</ul>
            : tab === "closed" ? <EmptyState title="No closed projects yet" text="When a project is finished, close it to keep a final record." />
            : <EmptyState title="No active projects" text={`Start a new one, or open ${[closed.length && "Closed", deleted.length && "Deleted"].filter(Boolean).join(" or ")} to see earlier work.`} />}
        </>
      )}
    </AppPage>
  );
}
