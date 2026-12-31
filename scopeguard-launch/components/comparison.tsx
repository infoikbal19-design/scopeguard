import { compareRequest, type CompareState, type Comparison } from "@/lib/text";
import type { Change, Price } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Badge } from "./ui/status-badge";

const PIECE = { asked: "bg-butter", agreed: "bg-mint", refused: "edge border-dashed border-input" };
const segment = "flex h-piece min-w-piece-min basis-0 items-center justify-center rounded-piece transition-[flex-grow] duration-500 ease-arrive";

/** One solid piece for what was agreed. Each added piece stands beside it, and looks at you. */
function AgreementBar({ bar, piece }: { bar: Comparison["rows"][number]["bar"]; piece: Comparison["piece"] }) {
  return (
    <div aria-hidden className="flex gap-1">
      <span className={cn(segment, "bg-agreed")} style={{ flexGrow: bar.agreed }} />
      {bar.piece > 0 && (
        <span className={cn(segment, "origin-left animate-grow gap-1", PIECE[piece])} style={{ flexGrow: bar.piece }}>
          {piece !== "refused" && [0, 1].map((eye) => <span key={eye} className="size-1.25 animate-blink rounded-full bg-ink" />)}
        </span>
      )}
    </div>
  );
}

/** Old and new budget and deadline. The new value is the loudest thing. */
export function ComparisonPanel({ labels, piece, rows, sideBySide }: Comparison & { sideBySide?: boolean }) {
  const Name = sideBySide ? "h2" : "h3"; // Under the page title, or under a card's title
  return (
    <div className={cn("flex flex-col gap-5 divide-border max-md:divide-y", sideBySide ? "md:flex-row md:gap-10 md:divide-x" : "divide-y")}>
      {rows.map((row) => (
        <section key={row.name} aria-label={row.name} className={cn("flex min-w-0 flex-1 flex-col gap-3.5 not-last:max-md:pb-5", sideBySide ? "md:not-last:pr-10" : "not-last:pb-5")}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Name className="text-body font-semibold">{row.name}</Name>
            <Badge className={!row.changed || piece === "refused" ? undefined : cn(PIECE[piece], "text-ink")}>{row.note}</Badge>
          </div>
          <dl className="flex flex-wrap items-end gap-x-5 gap-y-2 tabular-nums">
            <div className="min-w-old-value">
              <dt className="text-small text-muted-foreground">{labels[0]}</dt>
              <dd className="text-heading leading-9 font-medium whitespace-nowrap text-muted-foreground">{row.before}</dd>
            </div>
            <div>
              <dt className="text-small text-muted-foreground">{labels[1]}</dt>
              <dd className="text-display font-semibold whitespace-nowrap">{row.after}</dd>
            </div>
          </dl>
          <AgreementBar bar={row.bar} piece={piece} />
        </section>
      ))}
    </div>
  );
}

export const RequestComparison = ({ state, change, price }: { state: CompareState; change: Change; price: Price }) => <ComparisonPanel {...compareRequest(state, change, price)} />;
