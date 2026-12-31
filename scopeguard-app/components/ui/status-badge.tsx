import { Check, CircleCheck, CircleX, Clock, Undo2 } from "lucide-react";
import { STATUS_LABEL } from "@/lib/text";
import type { Status } from "@/lib/types";
import { cn } from "@/lib/utils";

const STYLES = {
  included: [Check, "bg-primary-subtle text-primary"],
  pending: [Clock, "bg-warning-subtle text-warning"],
  approved: [CircleCheck, "bg-success-subtle text-success"],
  declined: [CircleX, "bg-destructive-subtle text-destructive"],
  withdrawn: [Undo2, "bg-muted text-muted-foreground"],
} as const;

export function StatusBadge({ status }: { status: Status }) {
  const [Icon, style] = STYLES[status];
  return (
    <span className={cn("inline-flex w-fit shrink-0 items-center gap-1 rounded-full px-2 py-1 text-caption font-medium whitespace-nowrap", style)}>
      <Icon aria-hidden className="size-4" />
      {STATUS_LABEL[status]}
    </span>
  );
}
