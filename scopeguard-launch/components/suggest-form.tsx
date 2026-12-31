"use client";

import { Archive } from "lucide-react";
import Link from "next/link";
import { suggestAction } from "@/app/actions/client";
import { useForm } from "@/hooks/use-form";
import { withNotice } from "@/lib/notices";
import { LIMITS, PATHS } from "@/lib/site";
import { validateImprovement } from "@/lib/validation";
import type { PortalFrame } from "@/server/portal";
import { ClientPage } from "./page-shell";
import { BackToPortal, DeadLink, MailLink, portalFoot } from "./portal-parts";
import { ActionBar } from "./ui/action-bar";
import { Card } from "./ui/blocks";
import { Button } from "./ui/button";
import { Field } from "./ui/field";
import { InlineMessage, Problem } from "./ui/inline-message";

export function SuggestForm({ data: d }: { data: PortalFrame }) {
  const portal = PATHS.portal(d.token);
  const f = useForm({ id: "suggest", initial: { name: "", text: "" }, validate: validateImprovement, action: (values) => suggestAction(values, d.token), onOk: () => f.go(withNotice(portal, "sent")) });
  const closed = f.problem === "closed";
  if (f.problem === "gone") return <DeadLink text="Your improvement was not sent. Check with the person who sent you the link." />;
  return (
    <ClientPage title="Suggest an improvement" text={`For ${d.project}, by ${d.business}`} scene="idea" back={<BackToPortal token={d.token} />} foot={portalFoot(d.business)}>
      <form {...f.form} className="flex flex-col gap-6">
        <Card>
          <Field label="Your name" autoComplete="name" help={`So ${d.business} knows who asked.`} {...f.field("name")} />
          <Field label="What would you like to add or change?" multiline help={`Up to ${LIMITS.message} characters.`} {...f.field("text")} />
        </Card>
        {!closed && <InlineMessage tone="info" title="This does not cost anything" text={`${d.business} will reply, or send you a price to approve first. Your budget and deadline stay the same until then.`} />}
        <Problem problem={f.problem} messages={{
          closed: { tone: "warning", icon: Archive, title: "This project was just closed", text: `Your improvement was not sent. Copy your text and email it to ${d.business}.`, children: <MailLink to={d} /> },
          tooMany: { tone: "warning", title: "Too many messages", text: `Your text is still here. Wait an hour, or email ${d.business}.`, children: <MailLink to={d} /> },
          own: { tone: "info", title: "This is your own project", text: "Only your client can suggest improvements here." },
          failed: { title: "We could not send your improvement", text: "Your text is still here. Check your connection, then try again." },
        }} />
        <ActionBar>
          {!closed && <Button type="submit" busy={f.busy && "Sending…"}>Send improvement</Button>}
          <Button variant="outline" asChild><Link href={portal}>{closed ? "Back to project" : "Go back"}</Link></Button>
        </ActionBar>
      </form>
    </ClientPage>
  );
}
