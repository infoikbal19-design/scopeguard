import type { ReactNode } from "react";
import { compareRequest, quote, type CompareState } from "@/lib/text";
import type { Change, Price } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ComparisonPanel } from "./comparison";
import { Bubble } from "./message-thread";

export type ClientCardProps = {
  title: string; clientMessage: string; reason?: string;
  /** Without a price, only the words are shown: for work that was agreed already, or a request that was withdrawn. */
  offer?: { state: CompareState; /** Null in the preview, until hours, days and cost are valid. */ price: Price | null; change: Change | null };
};

export function Part({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h3 className="text-small font-medium text-muted-foreground">{label}</h3>
      <p className={cn("text-body wrap-break-word whitespace-pre-line", !children && "text-muted-foreground")}>{children || hint}</p>
    </div>
  );
}

const side = "px-5 md:px-7";

/** What the client sees, like a slip that they can tear off. The website, the preview and the client's page share it, so it takes no hours and no hourly rate. */
export function ClientCard({ title, clientMessage, reason, offer }: ClientCardProps) {
  const comparison = offer?.price && offer.change && compareRequest(offer.state, offer.change, offer.price);
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-card border border-border bg-card shadow-slip">
      <div className={cn("flex flex-col gap-4 bg-blush-subtle py-5 md:py-7", side)}>
        <h2 className={cn("text-title font-semibold wrap-break-word md:text-display", !title && "text-muted-foreground")}>{title || "Request title"}</h2>
        <div className="flex flex-col gap-2">
          <h3 className="text-small font-semibold text-muted-foreground">What was asked</h3>
          <Bubble from="client" className="bg-card"><p className={clientMessage ? undefined : "text-muted-foreground"}>{clientMessage ? quote(clientMessage) : "Your client’s words will appear here."}</p></Bubble>
        </div>
      </div>
      {(offer || reason) && (
        <div className={cn("flex flex-col gap-6 py-5 md:py-7", side)}>
          <Part label={offer ? "Why it is extra" : "Why it is included"} hint="Your reason will appear here.">{reason}</Part>
          {comparison && <ComparisonPanel {...comparison} />}
        </div>
      )}
      {offer && (
        <div className={side}>
          <p className={cn("border-t-2 border-dashed border-border pt-5 pb-5 text-body md:pb-7", !comparison && "text-muted-foreground")}>{comparison ? comparison.sentence : "Add hours and extra days to see the new budget and deadline."}</p>
        </div>
      )}
    </article>
  );
}
