"use client";

import { useEffect, useState } from "react";
import { CreditCard, Receipt } from "lucide-react";
import { cancelPlanAction, keepPlanAction, openCardAction, startPaymentAction } from "@/app/actions/account";
import { useAction } from "@/hooks/use-action";
import { useNotice } from "@/hooks/use-notice";
import type { PaidOffer, Plan } from "@/lib/plans";
import { PATHS } from "@/lib/site";
import { longDate, shortDate } from "@/lib/text";
import type { LocalTime } from "@/lib/types";
import { AppPage, HOME } from "./page-shell";
import { PlanCards } from "./plan-cards";
import { Card, Fact, Facts } from "./ui/blocks";
import { Button, Buttons } from "./ui/button";
import { ConfirmDialog } from "./ui/confirm-dialog";
import { InlineMessage, Problem, type Message } from "./ui/inline-message";
import { TextLink } from "./ui/text-link";

export type Billing = { plan: Plan; card: string | null; renewsAt: LocalTime | null; endsAt: LocalTime | null; payBy: LocalTime | null; payRetryAt: LocalTime | null; endedAt: LocalTime | null };
type Props = {
  billing: Billing; offer: PaidOffer; email: string;
  /** False while the price is not decided. */
  canBuy: boolean;
  /** The project that stays active, and whether the others are read-only. */
  active: { id: string; name: string } | null; othersReadOnly: boolean;
};

export function PlansPage({ billing: b, offer, email, canBuy, active, othersReadOnly }: Props) {
  const payment = useNotice("payment");
  const atLimit = useNotice("limit");
  const pay = useAction(startPaymentAction);
  const portal = useAction(openCardAction);
  const cancel = useAction(cancelPlanAction);
  const keep = useAction(keepPlanAction);
  const [asking, setAsking] = useState(false);
  const paid = b.plan === "paid";
  const confirming = payment === "done" && !paid;

  // The provider tells our server, not this page, so the page looks again until it has.
  const { refresh } = pay;
  useEffect(() => {
    if (!confirming) return;
    const timer = setInterval(refresh, 3000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `refresh` only uses the router
  }, [confirming]);

  const openUrl = async (action: typeof pay | typeof portal) => { const result = await action.run(); if (result?.ok) location.assign(result.url); };
  const updateCard = <TextLink onClick={() => openUrl(portal)}>Update card</TextLink>;

  const message = ((): Message | null => {
    if (paid) {
      if (b.payBy) return { tone: "error", title: "Your payment did not go through", text: `Update your card by ${longDate(b.payBy)}. After that, your plan ends and you go back to the free plan.`, children: updateCard };
      if (b.endsAt) return { tone: "info", title: `Your paid plan ends on ${longDate(b.endsAt)}`, text: "You will not be charged again.", children: <TextLink onClick={async () => { if ((await keep.run())?.ok) keep.refresh(); }}>{keep.busy ? "Saving…" : "Keep the paid plan"}</TextLink> };
      return payment === "done" ? { tone: "success", title: "Your paid plan has started", text: `A receipt is on its way to ${email}.`, children: <TextLink href={PATHS.dashboard}>Go to dashboard</TextLink> } : null;
    }
    if (confirming) return { tone: "warning", title: "We are confirming your payment", text: "This can take a minute. You can leave this page. We will email your receipt." };
    if (payment === "stopped") return { tone: "info", title: "You did not finish the payment", text: "You have not been charged, and you are still on the free plan." };
    if (payment === "failed") return { tone: "error", title: "Your payment did not go through", text: "You have not been charged. Try again, or use another card." };
    if (b.endedAt && othersReadOnly) return { tone: "info", title: `Your paid plan ended on ${longDate(b.endedAt)}`, text: `${active ? `${active.name} is active. ` : ""}Your other projects are read-only until you upgrade, or close or delete projects. Client portals still work.` };
    if (atLimit && active) return { tone: "info", title: "Your free plan has one active project", text: `Upgrade to start another, or close or delete ${active.name} to stay on the free plan.`, children: <TextLink href={PATHS.project(active.id)}>Go to {active.name}</TextLink> };
    return null;
  })();
  const notOpened = { title: "We could not open the payment page", text: "You have not been charged. Try again in a few minutes." };

  return (
    <AppPage title="Plans" text="Prices are per business. You can cancel at any time." crumbs={[HOME, { label: "Account", href: PATHS.account }, { label: "Plans" }]}>
      {message && !pay.problem && !cancel.problem && <InlineMessage {...message} />}
      <Problem problem={pay.problem ?? portal.problem} messages={{ failed: notOpened, notReady: { tone: "info", title: "The paid plan is not on sale yet", text: "You have not been charged. You can keep using the free plan." } }} />
      <Problem problem={cancel.problem} messages={{ failed: { title: "We could not cancel your plan", text: "It is still running. Try again, or contact help." } }} />
      <Problem problem={keep.problem} messages={{ failed: { title: "We could not change your plan", text: "It still ends on the date above. Try again." } }} />
      <PlanCards offer={offer} slots={{
        free: { tag: paid ? undefined : "Your plan" },
        paid: paid ? { tag: b.endsAt ? `Ends ${shortDate(b.endsAt)}` : "Your plan" }
          : confirming ? {}
          : canBuy ? { action: <Button busy={pay.busy && "Opening secure payment…"} onClick={() => openUrl(pay)}>{payment === "failed" ? "Try again" : "Choose the paid plan"}</Button> }
          : { note: "Not on sale yet." },
      }} />
      {paid && (
        <Card title="Billing">
          <Facts>
            <Fact label="Card">{b.card ?? "With our payment provider"}</Fact>
            <Fact label="Next payment">{b.endsAt ? "None" : b.payBy ? (b.payRetryAt ? `Trying again on ${longDate(b.payRetryAt)}` : "Waiting for a new card") : `Renews on ${longDate(b.renewsAt!)}`}</Fact>
          </Facts>
          <Buttons>
            <Button variant="outline" onClick={() => openUrl(portal)}><CreditCard aria-hidden />Change card</Button>
            <Button variant="outline" onClick={() => openUrl(portal)}><Receipt aria-hidden />See receipts</Button>
            {!b.endsAt && <Button variant="quiet" busy={cancel.busy && "Cancelling…"} onClick={() => setAsking(true)}>Cancel plan</Button>}
          </Buttons>
          <p className="text-small text-muted-foreground">Card details are kept by our payment provider. We never see them.</p>
        </Card>
      )}
      <ConfirmDialog
        open={asking} onOpenChange={setAsking} scene="bye" on="blush" title="Cancel the paid plan?" cancel="Keep plan" confirm="Cancel plan" danger
        text={`It keeps working until ${b.renewsAt ? longDate(b.renewsAt) : "the end of the paid time"}. After that you choose one project to stay active, and the others become read-only. Nothing is deleted.`}
        onConfirm={async () => { if ((await cancel.run())?.ok) cancel.refresh(); }}
      />
    </AppPage>
  );
}
