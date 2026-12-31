"use client";

import Link from "next/link";
import { ChevronRight, Clock } from "lucide-react";
import { currentTotals, pendingCount } from "@/lib/calculations";
import { resetDemo, useData } from "@/lib/store";
import { money, shortDate } from "@/lib/text";
import type { Data, Project } from "@/lib/types";
import { DesignerPage, PageHeading, PageTitle } from "./page-shell";
import { Button } from "./ui/button";
import { EmptyState } from "./ui/empty-state";
import { InlineMessage } from "./ui/inline-message";

export function Dashboard() {
  const data = useData();
  return (
    <DesignerPage>
      <PageTitle>Projects</PageTitle>
      <div className="flex flex-col gap-6 md:gap-8">
        {!data ? (
          <Loading />
        ) : (
          <>
            <PageHeading title="Projects" text="Current budgets and deadlines include approved extra work." />
            {data.unreadable && <InlineMessage announce tone="info" title="We loaded the sample projects" text="We could not read your saved data. Earlier changes are not shown." />}
            {data.projects.length ? (
              <ul className="flex flex-col gap-4">{data.projects.map((p) => <ProjectRow key={p.id} project={p} data={data} />)}</ul>
            ) : (
              <EmptyState as="h2" title="No projects yet" text="Restore the sample data to explore the demo." action={<Button onClick={resetDemo}>Restore sample data</Button>} />
            )}
          </>
        )}
      </div>
    </DesignerPage>
  );
}

/** The server sends this. It stays hidden for 200 ms, so it does not flash. */
function Loading() {
  return (
    <div className="flex animate-appear-late flex-col gap-6 md:gap-8">
      <PageHeading live title="Projects" text="Loading your projects" />
      <div aria-hidden className="flex flex-col gap-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col justify-between gap-3 rounded-card border border-border bg-card p-4 *:*:bg-border md:flex-row md:p-6">
            <div className="flex flex-col gap-2 *:rounded-control"><div className="h-6 w-50" /><div className="h-4 w-30" /></div>
            <div className="flex items-center gap-4 *:rounded-control"><div className="h-10 w-30" /><div className="h-10 w-30" /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

const Figure = ({ label, value }: { label: string; value: string }) => (
  <span className="flex flex-col md:w-row-figure">
    <span className="text-small text-muted-foreground">{label}</span>
    <span className="text-body font-medium tabular-nums">{value}<span className="sr-only">, </span></span>
  </span>
);

function ProjectRow({ project, data }: { project: Project; data: Data }) {
  const { budget, deadline } = currentTotals(project, data.requests);
  const waiting = pendingCount(project.id, data.requests);
  const waitingText = waiting ? `${waiting} waiting for client` : "Nothing waiting";
  return (
    <li>
      <Link
        href={`/projects/${project.id}`}
        className="focus-ring flex items-center gap-4 rounded-card border border-border bg-card p-4 transition-colors hover:bg-muted md:p-6"
      >
        <span className="flex min-w-0 flex-1 flex-col gap-3 md:flex-row md:items-center md:gap-4">
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-heading font-semibold wrap-break-word">{project.name}<span className="sr-only">, </span></span>
            <span className="text-small text-muted-foreground">{project.client}<span className="sr-only">, </span></span>
          </span>
          <span className="flex flex-wrap gap-x-6 gap-y-2 md:flex-nowrap md:gap-4">
            <Figure label="Current budget" value={money(budget)} />
            <Figure label="Current deadline" value={shortDate(deadline)} />
          </span>
          <span className={`flex items-center gap-1 text-small md:w-row-waiting ${waiting ? "font-medium text-warning" : "text-muted-foreground"}`}>
            {waiting > 0 && <Clock aria-hidden className="size-4" />}
            {waitingText}
          </span>
        </span>
        <ChevronRight aria-hidden className="size-5 shrink-0 text-muted-foreground" />
      </Link>
    </li>
  );
}
