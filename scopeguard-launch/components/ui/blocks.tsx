import type { ReactNode } from "react";
import { Check, Minus, X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Mini, Scene, type SceneName } from "../art";

export function Card({ as: Tag = "section", title, text, children, className }: { as?: "section" | "div" | "article"; title?: string; text?: string; children?: ReactNode; className?: string }) {
  return (
    <Tag className={cn("flex min-w-0 flex-col gap-4 rounded-card border border-border bg-card p-5 shadow-card md:p-7", className)}>
      {title && (
        <div className="flex flex-col gap-1">
          <h2 className="text-heading font-semibold">{title}</h2>
          {text && <p className="text-small text-muted-foreground">{text}</p>}
        </div>
      )}
      {children}
    </Tag>
  );
}

/** A section with its heading, and sometimes a link beside it. `card` puts it on one. */
export function Section({ title, aside, card, as: Title = "h2", children, className }: { title: string; aside?: ReactNode; card?: boolean; as?: "h2" | "h3"; children: ReactNode; className?: string }) {
  const content = (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <Title className="text-heading font-semibold">{title}</Title>
        {aside}
      </div>
      {children}
    </>
  );
  return card ? <Card className={className}>{content}</Card> : <section aria-label={title} className={cn("flex min-w-0 flex-col gap-4", className)}>{content}</section>;
}

/** Rows in a card, with a line between them. */
export const Rows = ({ children }: { children: ReactNode }) => <ul className="flex flex-col divide-y divide-border">{children}</ul>;

export function Facts({ children }: { children: ReactNode }) {
  return <dl className="grid grid-cols-2 gap-x-4 gap-y-6 rounded-panel bg-muted p-5">{children}</dl>;
}
export const Fact = ({ label, wide, children }: { label: string; wide?: boolean; children: ReactNode }) => (
  <div className={wide ? "col-span-2 min-w-0" : "min-w-0"}>
    <dt className="text-small font-medium text-muted-foreground">{label}</dt>
    <dd className="text-body wrap-break-word whitespace-pre-line">{children}</dd>
  </div>
);

const MARKS: Record<string, [LucideIcon, string]> = { yes: [Check, "bg-mint text-ink"], no: [X, "bg-muted text-muted-foreground"], plain: [Minus, "text-muted-foreground"] };
/** A list where each line starts with a check, a cross or a dash. */
export function MarkedList({ mark, items, className }: { mark: "yes" | "no" | "plain"; items: readonly string[]; className?: string }) {
  const [Icon, style] = MARKS[mark];
  return (
    <ul className={cn("flex flex-col gap-2.5 text-body", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5">
          <span aria-hidden className={cn("flex size-6 shrink-0 items-center justify-center rounded-piece", style)}><Icon className="size-4" /></span>
          <span className="min-w-0 wrap-break-word">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Always on the page, so that screen readers notice when the text appears. */
export function Toast({ text }: { text: string | null }) {
  return (
    <div role="status" className={text ? undefined : "sr-only"}>
      {text && (
        <div key={text} className="on-brand flex w-fit animate-rise items-center gap-3 rounded-full bg-brand py-2.5 pr-5 pl-3 text-body font-medium shadow-toast">
          <Mini name="success" on="brand" className="h-9" />
          {text}
        </div>
      )}
    </div>
  );
}

/** Quiet shapes while a page loads. They wait 200 ms, so they do not flash. */
export const Skeleton = ({ className, light }: { className: string; /** On the pink band. */ light?: boolean }) => <span aria-hidden className={cn("block max-w-full animate-breathe rounded-control", light ? "bg-card" : "bg-border", className)} />;
export const Late = ({ children, label }: { children: ReactNode; label: string }) => (
  <div className="flex animate-appear-late flex-col gap-6 md:gap-8"><p role="status" className="sr-only">{label}</p>{children}</div>
);

/** An empty place, with somebody who waits in it. */
export function EmptyState({ as: Title = "h2", title, text, scene = "sleep", children }: { as?: "h2" | "h3"; title: string; text: string; scene?: SceneName; children?: ReactNode }) {
  return (
    <div className="edge flex flex-col items-start gap-5 rounded-card border-dashed border-input p-6 md:p-8">
      <Scene name={scene} />
      <div className="flex flex-col gap-1.5">
        <Title className="text-title font-semibold">{title}</Title>
        <p className="text-body text-muted-foreground">{text}</p>
      </div>
      {children}
    </div>
  );
}
