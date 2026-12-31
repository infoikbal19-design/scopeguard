import type { ReactNode } from "react";
import { FREE_POINTS, paidPoints, priceText, type PaidOffer, type Plan } from "@/lib/plans";
import { cn } from "@/lib/utils";
import { Scene } from "./art";
import { Card, MarkedList } from "./ui/blocks";

type Slot = { action?: ReactNode; note?: string; tag?: string };

/** The website and the Plans page show the same two cards. */
export function PlanCards({ offer, slots, as: Heading = "h2" }: { as?: "h2" | "h3"; offer: PaidOffer; slots: Partial<Record<Plan, Slot>> }) {
  const plans = [
    { plan: "free", name: "Free", price: "$0", points: FREE_POINTS, scene: "done" },
    { plan: "paid", name: "Paid", price: priceText(offer), points: paidPoints(offer), scene: "team" },
  ] as const;
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-6">
      {plans.map(({ plan, name, price, points, scene }) => {
        const { action, note, tag } = slots[plan] ?? {};
        const dark = plan === "paid";
        return (
          <Card key={plan} className={cn(dark && "on-brand")}>
            <Scene name={scene} on={dark ? "brand" : "light"} className="h-20 self-start" />
            <div className="flex min-h-7 items-center justify-between gap-3">
              <Heading className="text-heading font-semibold">{name}</Heading>
              {tag && <span className={cn("rounded-full px-2.5 py-1 text-caption font-semibold", dark ? "bg-butter text-ink" : "bg-primary-subtle text-primary")}>{tag}</span>}
            </div>
            <p className="text-page-phone font-semibold tabular-nums md:text-page">{price}</p>
            <MarkedList mark="yes" items={points} />
            {note && <p className="text-small text-muted-foreground">{note}</p>}
            {action && <div className="mt-auto flex flex-col pt-2">{action}</div>}
          </Card>
        );
      })}
    </div>
  );
}
