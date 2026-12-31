import { Lock, Plus } from "lucide-react";
import Link from "next/link";
import { AppPage, HOME } from "@/components/page-shell";
import { ProjectForm } from "@/components/project-form";
import { ActionBar } from "@/components/ui/action-bar";
import { Button } from "@/components/ui/button";
import { InlineMessage } from "@/components/ui/inline-message";
import { PATHS } from "@/lib/site";
import { longDate } from "@/lib/text";
import { projectPage } from "@/server/page-data";

export default async function Page({ params }: PageProps<"/projects/[id]/edit">) {
  const { id } = await params;
  const { project: p } = (await projectPage(PATHS.editProject(id), id, true)).data;
  if (p.lockedOn) {
    return (
      <AppPage title="Edit project" text={`${p.name} for ${p.client}`} scene="calm" crumbs={[HOME, { label: p.name, href: PATHS.project(id) }, { label: "Edit project" }]}>
        <InlineMessage tone="info" icon={Lock} title="The agreement can no longer be edited" text={`A request was compared with it on ${longDate(p.lockedOn)}. To change the budget, deadline or work, send your client a request.`} />
        <ActionBar>
          <Button asChild><Link href={PATHS.newRequest(id)}><Plus aria-hidden />New request</Link></Button>
          <Button variant="outline" asChild><Link href={PATHS.project(id)}>Back to project</Link></Button>
        </ActionBar>
      </AppPage>
    );
  }
  const { name, client, clientEmail, deliverables, exclusions } = p;
  return <ProjectForm project={{ id, name }} currency={p.currency} initial={{ name, client, clientEmail, deliverables, exclusions, budget: String(p.agreedBudget), deadline: p.agreedDeadline, hourlyRate: String(p.hourlyRate), revisions: String(p.revisionLimit) }} />;
}
