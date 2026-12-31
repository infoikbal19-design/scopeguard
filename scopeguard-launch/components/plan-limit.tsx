"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { PATHS } from "@/lib/site";
import { longDate, plural } from "@/lib/text";
import type { DateText } from "@/lib/types";
import { Button } from "./ui/button";
import { ConfirmDialog } from "./ui/confirm-dialog";

export type PlanState = { /** Null when the plan has no limit. */ limit: number | null; free: boolean; /** The project that uses the free plan. */ active: { id: string; name: string } | null };
type Props = PlanState & { open: boolean; onOpenChange: (open: boolean) => void; /** Set when they wanted to restore a project, not start one. */ restoring?: { name: string; until: DateText } };

/** Why there is no room for one more project, and what to do about it. */
export function PlanLimit({ limit, free, active, restoring, ...dialog }: Props) {
  const router = useRouter();
  const other = active?.name ?? "it";
  const text = restoring
    ? `To restore ${restoring.name}, close or delete ${free ? other : "another project"} first${free ? ", or choose the paid plan" : ""}. You can still restore it until ${longDate(restoring.until)}.`
    : `Close or delete ${free ? other : "a project"} to start another${free ? " project, or choose the paid plan" : ""}. Closed projects stay readable. Deleted ones can be restored for 30 days.`;
  return (
    <ConfirmDialog
      {...dialog} scene="limit" on="sky" text={text}
      title={free ? "Your free plan has one active project" : `Your paid plan has ${plural(limit ?? 0, "active project")}`}
      cancel="Cancel" confirm={free ? "See plans" : "OK"} onConfirm={() => { if (free) router.push(`${PATHS.plans}?limit=1`); }}
      other={free && active ? <Button variant="outline" asChild><Link href={PATHS.project(active.id)}>Go to {active.name}</Link></Button> : undefined}
    />
  );
}
