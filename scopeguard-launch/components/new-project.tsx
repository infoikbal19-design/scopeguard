"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PATHS } from "@/lib/site";
import { PlanLimit, type PlanState } from "./plan-limit";
import { ActionBar } from "./ui/action-bar";
import { Button } from "./ui/button";

/** Opens the form, or explains the plan's limit. */
export function NewProject({ canCreate, startOpen, ...plan }: PlanState & { canCreate: boolean; startOpen: boolean }) {
  const [open, setOpen] = useState(startOpen && !canCreate);
  const label = <><Plus aria-hidden />New project</>;
  return (
    <ActionBar>
      {canCreate ? <Button asChild><Link href={PATHS.newProject}>{label}</Link></Button> : <Button onClick={() => setOpen(true)}>{label}</Button>}
      <PlanLimit {...plan} open={open} onOpenChange={setOpen} />
    </ActionBar>
  );
}
