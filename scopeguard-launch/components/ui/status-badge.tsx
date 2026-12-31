import { Archive, Check, CircleCheck, CircleX, Clock, Eye, FileText, Lightbulb, Lock, MailX, MessageCircle, Pencil, Send, Undo2, type LucideIcon } from "lucide-react";
import { BADGE_LABEL, type BadgeKind } from "@/lib/text";
import { cn } from "@/lib/utils";

const GREY = "bg-muted text-muted-foreground", YELLOW = "bg-warning-subtle text-warning", PINK = "bg-blush-subtle text-berry", RED = "bg-destructive-subtle text-destructive";

/** Icon, badge colours, and the solid colour of a tile or a panel's header (the badge's own colours when there is none). */
const STYLES: Record<BadgeKind, [LucideIcon, string, string?]> = {
  draft: [Pencil, GREY], withdrawn: [Undo2, GREY], closed: [Archive, GREY], readonly: [Lock, GREY],
  included: [Check, "bg-sky-subtle text-ocean", "bg-sky"],
  approved: [CircleCheck, "bg-success-subtle text-success", "bg-mint"],
  declined: [CircleX, RED], undelivered: [MailX, RED],
  pending: [Clock, YELLOW, "bg-butter"], toAnswer: [Clock, YELLOW, "bg-butter"], open: [Clock, YELLOW, "bg-butter"],
  question: [MessageCircle, PINK], answer: [MessageCircle, PINK], new: [Lightbulb, PINK, "bg-blush"],
  sent: [Send, GREY, "bg-blush"], seen: [Eye, GREY, "bg-blush"],
  replied: [MessageCircle, "bg-primary-subtle text-primary", "bg-mint"],
  agreement: [FileText, GREY, "on-brand bg-brand"],
};

export function Badge({ icon: Icon, className, children }: { icon?: LucideIcon; className?: string; children: string }) {
  return (
    <span className={cn("inline-flex min-h-7 w-fit shrink-0 items-center gap-1.5 rounded-full px-2.5 text-small font-medium", className ?? GREY)}>
      {Icon && <Icon aria-hidden className="size-4 shrink-0" />}
      {children}
    </span>
  );
}

/** `plain` on a coloured background, where the badge is white. */
export function StatusBadge({ status, plain, children }: { status: BadgeKind; plain?: boolean; /** Other words, such as "2 new questions". */ children?: string }) {
  const [icon, style] = STYLES[status];
  return <Badge icon={icon} className={plain ? "bg-card text-foreground" : style}>{children ?? BADGE_LABEL[status]}</Badge>;
}

export const solidColor = (status: BadgeKind) => { const [, badge, solid] = STYLES[status]; return solid ?? badge; };

/** The picture in front of a row. The badge beside it says the same in words. */
export function StatusTile({ status, className = "size-11" }: { status: BadgeKind; className?: string }) {
  const [Icon] = STYLES[status];
  return <span aria-hidden className={cn("flex shrink-0 items-center justify-center rounded-tile", solidColor(status), className)}><Icon className="size-5" /></span>;
}
