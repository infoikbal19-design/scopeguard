"use client";

import Link from "next/link";
import { useState } from "react";
import { chooseActiveAction } from "@/app/actions/work";
import { useAction } from "@/hooks/use-action";
import { PATHS } from "@/lib/site";
import { ClientTile } from "./client-tile";
import { AppPage } from "./page-shell";
import { ActionBar } from "./ui/action-bar";
import { Button } from "./ui/button";
import { Problem } from "./ui/inline-message";

type Choice = { id: string; name: string; client: string; text: string };

/** Shown once, after a paid plan ends with more than one open project. */
export function ChooseActive({ projects }: { projects: Choice[] }) {
  const [chosen, setChosen] = useState(projects[0].id);
  const save = useAction(chooseActiveAction);
  return (
    <AppPage title="Choose the project that stays active" width="narrow" text="Your paid plan has ended. The free plan has one active project. The others become read-only until you close or delete projects, or upgrade again.">
      <fieldset className="flex flex-col gap-3">
        <legend className="sr-only">Project that stays active</legend>
        {projects.map((p) => (
          <label key={p.id} className="flex cursor-pointer items-center gap-3 rounded-panel border border-input bg-card p-4 transition-colors has-checked:border-primary has-checked:bg-primary-subtle has-checked:inset-ring-1 has-checked:inset-ring-primary has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring">
            <input type="radio" name="active" checked={chosen === p.id} onChange={() => setChosen(p.id)} className="size-5 shrink-0 accent-primary outline-none" />
            <ClientTile projectId={p.id} client={p.client} className="size-11 text-heading" />
            <span className="min-w-0 wrap-break-word"><span className="block text-body font-semibold">{p.name}</span><span className="block text-small text-muted-foreground">{p.client}. {p.text}</span></span>
          </label>
        ))}
      </fieldset>
      <Problem problem={save.problem} messages={{ failed: { title: "We could not save your choice", text: "Nothing has changed. Try again." } }} />
      <ActionBar>
        <Button busy={save.busy && "Saving…"} onClick={async () => { if ((await save.run(chosen))?.ok) save.refresh(); }}>Keep this project active</Button>
        <Button variant="outline" asChild className="max-md:hidden"><Link href={PATHS.plans}>See plans</Link></Button>
      </ActionBar>
    </AppPage>
  );
}
