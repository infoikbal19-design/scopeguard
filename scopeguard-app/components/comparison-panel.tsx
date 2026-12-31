import { extraDays, money, shortDate } from "@/lib/text";
import type { Change, Totals } from "@/lib/types";
import { cn } from "@/lib/utils";

type Row = { name: string; note: string; before: string; after: string };

type Props = { labels: [string, string]; before: Totals; after: Totals; notes: [string, string]; sideBySide?: boolean };

/** Old and new budget and deadline. The new value is the loudest thing. */
export function ComparisonPanel({ labels, before, after, notes, sideBySide }: Props) {
  const rows: Row[] = [
    { name: "Budget", note: notes[0], before: money(before.budget), after: money(after.budget) },
    { name: "Deadline", note: notes[1], before: shortDate(before.deadline), after: shortDate(after.deadline) },
  ];
  const Name = sideBySide ? "h2" : "h3"; // Under the page title, or under a card's title
  return (
    <div className={cn("flex flex-col gap-4", sideBySide && "md:flex-row md:gap-8")}>
      {rows.map((row) => (
        <section key={row.name} aria-label={row.name} className="flex min-w-0 flex-1 flex-col gap-2 border-t border-border pt-4">
          <div className="flex flex-wrap justify-between gap-x-2 text-small">
            <Name className="font-medium">{row.name}</Name>
            <span className="text-muted-foreground">{row.note}</span>
          </div>
          <dl className="flex flex-wrap items-end gap-x-4 gap-y-2 tabular-nums">
            <div className="min-w-old-value">
              <dt className="text-small text-muted-foreground">{labels[0]}</dt>
              <dd className="text-body leading-9 text-muted-foreground">{row.before}</dd>
            </div>
            <div>
              <dt className="text-small text-muted-foreground">{labels[1]}</dt>
              <dd className="text-display font-semibold">{row.after}</dd>
            </div>
          </dl>
        </section>
      ))}
    </div>
  );
}

type Price = { cost: number; extraDays: number };

/** Labels and values for one request, by what has happened to it. */
export function RequestComparison({ state, change, price }: { state: "waiting" | "approved" | "declined"; change: Change; price: Price }) {
  if (state === "declined") {
    return <ComparisonPanel labels={["Asked for", "Stayed at"]} before={change.after} after={change.before} notes={["No change", "No change"]} />;
  }
  return (
    <ComparisonPanel
      labels={state === "waiting" ? ["Now", "If approved"] : ["Before", "After approval"]}
      before={change.before}
      after={change.after}
      notes={[price.cost === 0 ? "No charge" : `${money(price.cost)} more`, price.extraDays === 0 ? "No change" : extraDays(price.extraDays)]}
    />
  );
}
