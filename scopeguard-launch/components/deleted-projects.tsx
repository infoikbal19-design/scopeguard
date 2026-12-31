"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";
import { restoreProjectAction } from "@/app/actions/work";
import { useAction } from "@/hooks/use-action";
import { useNotice } from "@/hooks/use-notice";
import { withNotice } from "@/lib/notices";
import { PATHS } from "@/lib/site";
import { longDate, shortDate } from "@/lib/text";
import type { ProjectList } from "@/server/projects";
import { PlanLimit, type PlanState } from "./plan-limit";
import { Button } from "./ui/button";
import { InlineMessage, Problem } from "./ui/inline-message";
import { TextLink } from "./ui/text-link";

type Deleted = ProjectList["deleted"][number];

/** Goes to the project when it is back. The parts stand where there is room for them. */
function useRestore(p: Deleted | undefined, plan: PlanState) {
  const restore = useAction(restoreProjectAction);
  const [limit, setLimit] = useState(false);
  async function run() {
    if (!p) return;
    const result = await restore.run(p.id);
    if (result?.ok) restore.go(withNotice(PATHS.project(p.id), result.told ? "restoredTold" : "restored"));
    else if (result?.problem === "limit") setLimit(true);
  }
  return {
    run, busy: restore.busy && "Restoring…",
    rest: p && (
      <>
        <Problem problem={restore.problem} messages={{
          gone: { title: "This project can no longer be restored", text: "It was restored already, or its 30 days are over." },
          failed: { title: "We could not restore this project", text: "It is still here. Try again." },
        }} />
        <PlanLimit {...plan} restoring={p} open={limit} onOpenChange={setLimit} />
      </>
    ),
  };
}

function DeletedRow({ project: p, plan }: { project: Deleted; plan: PlanState }) {
  const restore = useRestore(p, plan);
  return (
    <li className="edge flex flex-col gap-4 rounded-card border-dashed border-input p-5 md:px-7 md:py-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-5">
        <div className="flex min-w-0 flex-1 items-center gap-3.5 md:gap-5">
          <span aria-hidden className="flex size-13 shrink-0 items-center justify-center rounded-tile bg-muted text-muted-foreground"><Trash2 className="size-6" /></span>
          <div className="min-w-0"><h2 className="text-heading font-semibold wrap-break-word">{p.name}</h2><p className="text-small wrap-break-word text-muted-foreground">{p.client}</p></div>
        </div>
        <p className="text-small text-muted-foreground md:max-w-side">Deleted {shortDate(p.deletedAt)}. After {shortDate(p.until)} it is gone for good.</p>
        <Button variant="outline" busy={restore.busy} onClick={restore.run}>Restore</Button>
      </div>
      {restore.rest}
    </li>
  );
}
export const DeletedProjects = ({ projects, plan }: { projects: Deleted[]; plan: PlanState }) => <ul className="flex flex-col gap-4">{projects.map((p) => <DeletedRow key={p.id} project={p} plan={plan} />)}</ul>;

/** On the dashboard, straight after deleting. */
export function JustDeleted({ projects, plan }: { projects: Deleted[]; plan: PlanState }) {
  const id = useNotice("deleted");
  const project = projects.find((p) => p.id === id);
  const restore = useRestore(project, plan);
  return project && (
    <>
      <InlineMessage announce tone="info" icon={Trash2} title={`${project.name} was deleted`} text={`You can restore it until ${longDate(project.until)}. Its client portal does not work while it is deleted.`}>
        <TextLink onClick={restore.run}>{restore.busy || "Restore project"}</TextLink>
      </InlineMessage>
      {restore.rest}
    </>
  );
}
