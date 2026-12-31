"use client";

import { FileText, Link2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { createProjectAction, editProjectAction } from "@/app/actions/work";
import { useForm } from "@/hooks/use-form";
import { useLeaveGuard } from "@/hooks/use-leave-guard";
import { withNotice } from "@/lib/notices";
import { PATHS } from "@/lib/site";
import { currencySign } from "@/lib/text";
import { validateProject, type ProjectForm as Values } from "@/lib/validation";
import { AppPage, HOME } from "./page-shell";
import { ActionBar } from "./ui/action-bar";
import { Card } from "./ui/blocks";
import { Button } from "./ui/button";
import { LeaveDialog } from "./ui/confirm-dialog";
import { Field, ListField } from "./ui/field";
import { InlineMessage, Problem } from "./ui/inline-message";

type Props = { initial: Values; currency: string; /** Set when a saved project is edited. */ project?: { id: string; name: string } };

export function ProjectForm({ initial, currency, project }: Props) {
  const back = project ? PATHS.project(project.id) : PATHS.dashboard;
  const [saved, setSaved] = useState(false);
  const f = useForm({
    id: "project", initial, validate: validateProject(currency),
    action: (values): Promise<Awaited<ReturnType<typeof createProjectAction>> | Awaited<ReturnType<typeof editProjectAction>>> => (project ? editProjectAction(values, project.id) : createProjectAction(values)),
    onOk: (result) => {
      guard.release();
      setSaved(true);
      f.go("id" in result ? withNotice(PATHS.project(result.id), "saved") : withNotice(back, "changed"));
    },
  });
  const guard = useLeaveGuard(!saved && JSON.stringify(f.values) !== JSON.stringify(initial));
  const sign = currencySign(currency);
  const title = project ? "Edit project" : "New project";
  return (
    <AppPage title={title} text={project ? "You can change these details until you send the first request." : "Write down what you and your client agreed."} scene="add" crumbs={[HOME, ...(project ? [{ label: project.name, href: back }] : []), { label: title }]}>
      <form {...f.form} className="flex flex-col gap-6 md:gap-8">
        <div className="grid items-start gap-5 lg:grid-cols-2 lg:gap-8">
          <Card title="Project" className="gap-6">
            <div className="flex flex-col gap-4">
              <Field label="Project name" autoComplete="off" {...f.field("name")} />
              <Field label="Client’s name" autoComplete="off" {...f.field("client")} />
              <Field label="Client’s email" type="email" autoComplete="off" help="We send requests here, but only when you press send." {...f.field("clientEmail")} />
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-4 md:flex-row">
                <Field label="Agreed budget" inputMode="decimal" prefix={sign} autoComplete="off" {...f.field("budget")} />
                <Field label="Agreed deadline" type="date" {...f.field("deadline")} />
              </div>
              <Field label="Hourly rate" inputMode="decimal" prefix={sign} suffix="an hour" autoComplete="off" help={`${project ? "" : "From your business setup. "}You can change it for this project. Clients never see it.`} {...f.field("hourlyRate")} />
            </div>
          </Card>
          <Card title="What you agreed" className="gap-6">
            <ListField label="Included" help="One thing per line, such as a page or a file." placeholder="Such as: Home page design" {...f.field("deliverables")} />
            <ListField label="Not included" help="Things the client might expect, but that cost extra. You can leave this empty." placeholder="Such as: Writing the page text" {...f.field("exclusions")} />
            <Field label="Rounds of revisions" inputMode="numeric" suffix="rounds" autoComplete="off" help="Use 0 if revisions are not included." {...f.field("revisions")} />
          </Card>
        </div>
        <Problem problem={f.problem} messages={{
          limit: { title: "Your plan has no room for another project", text: "Your text is still here. Close or delete a project, or choose the paid plan, then save again." },
          locked: { title: "The agreement can no longer be edited", text: "A request was compared with it. Go back to the project to see it." },
          failed: { title: "We could not save this project", text: "Your text is still here. Try again, or copy it somewhere safe." },
        }} />
        {project ? <InlineMessage tone="info" icon={FileText} title="Your client can see that the agreement changed" text="The portal shows the newest version and the date of each change." />
          : <InlineMessage tone="info" icon={Link2} title="Saving makes a private portal for your client" text={`You can copy its link on the next page. We do not send anything to ${f.values.client.trim() || "your client"}.`} />}
        <ActionBar>
          <Button type="submit" busy={f.busy && "Saving…"}>{project ? "Save changes" : "Save project"}</Button>
          <Button variant="quiet" className="max-md:hidden" asChild><Link href={back}>Cancel</Link></Button>
        </ActionBar>
      </form>
      <LeaveDialog {...guard} />
    </AppPage>
  );
}
