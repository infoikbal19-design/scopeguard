import type { Ref } from "react";
import { CircleAlert, CircleCheck, Clock, Info } from "lucide-react";
import { cn, reveal } from "@/lib/utils";

const TONES = {
  info: [Info, "text-muted-foreground", "bg-muted"],
  success: [CircleCheck, "text-success", "bg-success-subtle"],
  warning: [Clock, "text-warning", "bg-warning-subtle"],
  error: [CircleAlert, "text-destructive", "bg-destructive-subtle"],
} as const;

export type Message = { tone: keyof typeof TONES; title: string; text?: string };

/** `announce` reads it out when it appears. Pass `ref` to move focus to it. */
export function InlineMessage({ tone, title, text, announce, ref }: Message & { announce?: boolean; ref?: Ref<HTMLDivElement> }) {
  const [Icon, color, background] = TONES[tone];
  return (
    <div ref={ref ?? (announce ? reveal : undefined)} tabIndex={ref ? -1 : undefined} role={announce ? "alert" : undefined} className={cn("focus-ring flex gap-3 rounded-control p-4", background)}>
      <Icon aria-hidden className={cn("mt-0.5 size-5 shrink-0", color)} />
      <div className="flex min-w-0 flex-col gap-1 text-body wrap-break-word">
        <p className="font-medium">{title}</p>
        {text && <p>{text}</p>}
      </div>
    </div>
  );
}
