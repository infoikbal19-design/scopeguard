"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ChevronLeft, ExternalLink } from "lucide-react";
import { changeFor, currentTotals } from "@/lib/calculations";
import type { ChangeRequest, Data, Project } from "@/lib/types";
import { ClientCard } from "./client-card";
import { CopiedToast, CopyButton, CopyFailed, LinkField, clientPath, useCopyLink } from "./copy-link";
import { DesignerPage, PageHeading, PageTitle } from "./page-shell";
import { Button } from "./ui/button";

export function SentView({ request, project, data }: { request: ChangeRequest; project: Project; data: Data }) {
  const link = useCopyLink(request.id);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); window.scrollTo(0, 0); }, []);

  return (
    <DesignerPage crumbs={[{ label: "Dashboard", href: "/" }, { label: project.name, href: `/projects/${project.id}` }, { label: "Request sent" }]}>
      <PageTitle>{`Ready to share, ${request.title}`}</PageTitle>
      <div className="flex flex-col gap-8">
        <PageHeading titleRef={heading} title="Ready to share" text="Your client can answer from this link." />
        <div className="grid gap-8 lg:grid-cols-[30fr_36fr] lg:gap-column-gap">
          <div className="flex min-w-0 flex-col items-stretch gap-4">
            {link.failed && <CopyFailed />}
            <LinkField {...link} />
            <div className="flex flex-col gap-3 md:flex-row md:flex-wrap">
              <CopyButton {...link} />
              <Button asChild variant="outline"><Link href={clientPath(request.id)}><ExternalLink aria-hidden />Open client view</Link></Button>
            </div>
            <Button asChild variant="quiet" className="md:self-start"><Link href={`/projects/${project.id}`}><ChevronLeft aria-hidden />Back to project</Link></Button>
            <CopiedToast {...link} />
          </div>
          <section aria-labelledby="preview" className="flex min-w-0 flex-col gap-4">
            <h2 id="preview" className="text-heading font-semibold">What your client will see</h2>
            <ClientCard {...request} state="waiting" price={request} change={changeFor(request, currentTotals(project, data.requests))} />
          </section>
        </div>
      </div>
    </DesignerPage>
  );
}
