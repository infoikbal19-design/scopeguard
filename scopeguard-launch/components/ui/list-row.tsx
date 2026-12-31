import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { rowId } from "./side-panel";

type Props = {
  /** The tile or the face in front. */
  lead: ReactNode;
  /** What it is, and its status. On a phone the status comes under the text. */
  badges: ReactNode;
  children: ReactNode;
  /** One of these, or none when it cannot be opened. */
  href?: string;
  opens?: { id: string; open: () => void };
};

/** A line in a card that opens a page or a panel. */
export function ListRow({ lead, badges, children, href, opens }: Props) {
  const style = "focus-ring group flex min-h-18 w-full items-start gap-3 rounded-field py-3.5 text-left md:items-center md:gap-4";
  const content = (
    <>
      {lead}
      <span className="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:gap-3">
        <span className="min-w-0 md:flex-1">{children}</span>
        <span className="flex shrink-0 flex-wrap items-center gap-2">{badges}</span>
      </span>
      {(href || opens) && <ChevronRight aria-hidden className="size-5 shrink-0 self-center text-muted-foreground transition-transform group-hover:translate-x-1" />}
    </>
  );
  if (href) return <li><Link href={href} className={style}>{content}</Link></li>;
  if (opens) return <li><button type="button" id={rowId(opens.id)} aria-haspopup="dialog" onClick={opens.open} className={style}>{content}</button></li>;
  return <li><div className={style}>{content}</div></li>;
}
