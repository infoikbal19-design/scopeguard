import type { ReactNode } from "react";
import { approvedSentence, declinedSentence, waitingSentence } from "@/lib/text";
import type { Change } from "@/lib/types";
import { cn } from "@/lib/utils";
import { RequestComparison } from "./comparison-panel";

type Props = {
  title: string;
  clientMessage: string;
  reason: string;
  state: "waiting" | "approved" | "declined";
  /** Null in the preview, until hours, days and cost are valid. */
  price: { cost: number; extraDays: number } | null;
  change: Change | null;
};

const SENTENCE = { waiting: waitingSentence, approved: approvedSentence, declined: declinedSentence };

function Part({ label, hint, children }: { label: string; hint: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h3 className="text-small font-medium text-muted-foreground">{label}</h3>
      <p className={cn("text-body wrap-break-word whitespace-pre-line", !children && "text-muted-foreground")}>{children || hint}</p>
    </div>
  );
}

/** What the client sees. The preview and the client's page share this card,
    so it takes no hours and no hourly rate. */
export function ClientCard({ title, clientMessage, reason, state, price, change }: Props) {
  return (
    <article className="flex flex-col gap-4 rounded-card border border-border bg-card p-4 md:p-6">
      <h2 className={cn("text-heading font-semibold wrap-break-word", !title && "text-muted-foreground")}>{title || "Request title"}</h2>
      <Part label="What was asked" hint="Your client’s words will appear here.">{clientMessage && `“${clientMessage}”`}</Part>
      <Part label="Why it is extra" hint="Your reason will appear here.">{reason}</Part>
      {price && change ? (
        <>
          <RequestComparison state={state} change={change} price={price} />
          <p className="border-t border-border pt-4 text-body">{SENTENCE[state](change, price)}</p>
        </>
      ) : (
        <p className="border-t border-border pt-4 text-body text-muted-foreground">Add hours and extra days to see the new budget and deadline.</p>
      )}
    </article>
  );
}
