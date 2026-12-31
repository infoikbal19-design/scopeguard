"use client";

import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronRight, Plus } from "lucide-react";
import { agreedTotals, currentTotals, daysBetween, toCents } from "@/lib/calculations";
import { peekIncludedMessage, setIncludedMessage, useData } from "@/lib/store";
import { money, priceLine } from "@/lib/text";
import type { ChangeRequest, Data, Project } from "@/lib/types";
import { ComparisonPanel } from "./comparison-panel";
import { DesignerPage, NotFoundPage, PageHeading, PageTitle } from "./page-shell";
import { RequestDetails, requestRowId } from "./request-details";
import { Agreement } from "./scope-list";
import { Button } from "./ui/button";
import { EmptyState } from "./ui/empty-state";
import { InlineMessage } from "./ui/inline-message";
import { StatusBadge } from "./ui/status-badge";
import { useIsPhone } from "./use-media";

export function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const data = useData();
  if (!data) return <DesignerPage crumbs={[{ label: "Dashboard", href: "/" }]}>{null}</DesignerPage>;
  const project = data.projects.find((p) => p.id === id);
  return project ? <ProjectView project={project} data={data} /> : <NotFoundPage kind="project" />;
}

function ProjectView({ project, data }: { project: Project; data: Data }) {
  const router = useRouter();
  const phone = useIsPhone();
  const openId = useSearchParams().get("request");
  const requests = data.requests.filter((r) => r.projectId === project.id);
  const agreed = agreedTotals(project);
  const current = currentTotals(project, data.requests);
  const added = toCents(current.budget - agreed.budget);
  const days = daysBetween(agreed.deadline, current.deadline);

  // Shown once, until the designer leaves this page.
  const [included] = useState(() => peekIncludedMessage(project.id));
  const message = useRef<HTMLDivElement>(null);
  useEffect(() => { setIncludedMessage(null); message.current?.focus(); }, []);

  const home = `/projects/${project.id}`;
  const newRequest = <Button asChild><Link href={`${home}/requests/new`}><Plus aria-hidden />New request</Link></Button>;

  return (
    <DesignerPage bar={newRequest} crumbs={[{ label: "Dashboard", href: "/" }, { label: project.name }]}>
      <PageTitle>{project.name}</PageTitle>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between gap-6">
          <PageHeading title={project.name} text={project.client} />
          {!phone && requests.length > 0 && newRequest}
        </div>
        {included && <InlineMessage ref={message} tone="success" title="Marked as included" text={`“${included}” is in the list below. The budget and deadline stay the same.`} />}
        <ComparisonPanel
          sideBySide
          labels={["Original", "Current"]}
          before={agreed}
          after={current}
          notes={[added ? `${money(added)} added` : "No change", days ? `${days} ${days === 1 ? "day" : "days"} added` : "No change"]}
        />
        <div className="grid gap-8 lg:grid-cols-[40fr_26fr] lg:gap-column-gap">
          <section aria-labelledby="requests" className="flex min-w-0 flex-col">
            <h2 id="requests" className="pb-2 text-heading font-semibold">Requests</h2>
            {requests.length ? (
              <ul>{requests.map((r) => <RequestRow key={r.id} request={r} href={`${home}?request=${r.id}`} />)}</ul>
            ) : (
              <EmptyState title="No requests yet" text="When your client asks for something new, add it here." action={!phone && <Button asChild><Link href={`${home}/requests/new`}>New request</Link></Button>} />
            )}
          </section>
          <Agreement project={project} />
        </div>
      </div>
      <RequestDetails request={requests.find((r) => r.id === openId) ?? null} current={current} onClose={() => router.replace(home, { scroll: false })} />
    </DesignerPage>
  );
}

/** The whole row opens the details. */
function RequestRow({ request: r, href }: { request: ChangeRequest; href: string }) {
  return (
    <li className="border-b border-border md:flex md:min-h-18">
      <Link
        id={requestRowId(r.id)}
        href={href}
        scroll={false}
        className="focus-ring flex items-center gap-3 rounded-control py-3 transition-colors md:flex-1 hover:bg-muted"
      >
        <span className="flex min-w-0 flex-1 flex-col gap-2 md:gap-0">
          <span className="text-body font-medium wrap-break-word">{r.title}<span className="sr-only">, </span></span>
          <span className="text-small text-muted-foreground tabular-nums">{priceLine(r)}<span className="sr-only">, </span></span>
          <span className="flex md:hidden"><StatusBadge status={r.status} /></span>
        </span>
        <span className="hidden min-w-row-status md:flex"><StatusBadge status={r.status} /></span>
        <ChevronRight aria-hidden className="size-5 shrink-0 text-muted-foreground" />
      </Link>
    </li>
  );
}
