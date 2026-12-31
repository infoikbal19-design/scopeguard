import type { ReactNode, Ref } from "react";
import { CircleAlert, CircleCheck, Clock, Info, Lightbulb, type LucideIcon } from "lucide-react";
import { cn, reveal } from "@/lib/utils";
import { Mini } from "../art";

/** Icon, tile and background. "idea" is for everything that a client writes. */
const TONES = {
  info: [Info, "bg-sky", "bg-sky-subtle"],
  idea: [Lightbulb, "bg-blush", "bg-blush-subtle"],
  success: [CircleCheck, "bg-mint", "bg-success-subtle"],
  warning: [Clock, "bg-butter", "bg-warning-subtle"],
  error: [CircleAlert, "bg-destructive text-white", "bg-destructive-subtle"],
} as const;

export type Message = { tone: keyof typeof TONES; title: string; text?: ReactNode; icon?: LucideIcon; /** Links under the text. */ children?: ReactNode };

/** `announce` reads it out when it appears. Pass `ref` to move focus to it. */
export function InlineMessage({ tone, title, text, icon, children, announce, ref }: Message & { announce?: boolean; ref?: Ref<HTMLDivElement> }) {
  const [ToneIcon, tile, background] = TONES[tone];
  const Icon = icon ?? ToneIcon;
  const figure = tone === "idea" || (!icon && (tone === "success" || tone === "warning")) ? tone : null;
  return (
    <div ref={ref ?? (announce ? reveal : undefined)} tabIndex={ref ? -1 : undefined} role={announce ? "alert" : undefined} className={cn("focus-ring flex gap-4 rounded-panel p-4", background, announce && "animate-rise")}>
      <span aria-hidden className={cn("flex size-10 shrink-0 items-center justify-center rounded-field", tile)}><Icon className="size-5" /></span>
      <div className={cn("flex min-w-0 flex-1 flex-col gap-1 text-body wrap-break-word", !text && "pt-2")}>
        <p className="font-semibold">{title}</p>
        {text && <p>{text}</p>}
        {children && <div className="flex flex-wrap gap-x-4">{children}</div>}
      </div>
      {figure && <Mini name={figure} className="h-14 max-md:hidden" />}
    </div>
  );
}

/** What went wrong, from a list of messages by problem. "failed" is the server not answering. */
export type Problems<P extends string> = Partial<Record<P | "failed", Omit<Message, "tone"> & { tone?: Message["tone"] }>>;
export function Problem<P extends string>({ problem, messages }: { problem: P | "failed" | null; messages: Problems<NoInfer<P>> }) {
  const found = problem && messages[problem];
  return found ? <InlineMessage announce tone="error" {...found} /> : null;
}
