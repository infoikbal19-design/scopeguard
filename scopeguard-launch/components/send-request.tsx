"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, ExternalLink, Send } from "lucide-react";
import Link from "next/link";
import { emailRequestAction, linkRequestAction } from "@/app/actions/work";
import { useAction } from "@/hooks/use-action";
import { useForm } from "@/hooks/use-form";
import { previewChange } from "@/lib/calculations";
import { PATHS } from "@/lib/site";
import { extraDaysText, money, shortDate, clockTime } from "@/lib/text";
import type { ChangeRequest, Project, Totals } from "@/lib/types";
import { validateSend } from "@/lib/validation";
import { ClientCard } from "./client-card";
import { CopyFailed, useCopyLink } from "./copy-link";
import { AppPage, HOME } from "./page-shell";
import { ActionBar } from "./ui/action-bar";
import { Card, Fact, Facts, Section, Toast } from "./ui/blocks";
import { Button } from "./ui/button";
import { Field } from "./ui/field";
import { Problem } from "./ui/inline-message";
import { TextLink } from "./ui/text-link";

const MESSAGE = "Hi, here is the extra request we discussed. You can see the cost and the new date, then approve or decline.";
type Props = { project: Project; request: ChangeRequest; current: Totals; replyTo: string };

export function SendRequest({ project: p, request: r, current, replyTo }: Props) {
  const link = useCopyLink(p.portal);
  const byLink = useAction(linkRequestAction);
  const f = useForm({ id: "send", initial: { to: p.clientEmail, message: MESSAGE }, validate: validateSend, action: (values) => emailRequestAction(values, r.id), onOk: () => f.refresh() });
  const [justSent] = useState(r.status === "draft");
  const sent = r.status !== "draft";
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (sent && justSent) heading.current?.focus(); }, [sent, justSent]);

  async function shareLink() {
    f.clear();
    await link.copy(); // First, because a browser allows copying only right after the press
    if ((await byLink.run(r.id))?.ok) byLink.refresh();
  }

  const card = (
    <Section title="What your client will see" aside={!sent && <TextLink href={PATHS.preview(p.id, r.id)} target="_blank">Preview page<ExternalLink aria-hidden /></TextLink>}>
      <ClientCard title={r.title} clientMessage={r.clientMessage} reason={r.reason} offer={{ state: "waiting", price: r, change: previewChange(current, r, p.currency) }} />
    </Section>
  );
  const shell = (title: string, crumb: string, text: string, left: React.ReactNode) => (
    <AppPage title={title} text={text} titleRef={heading} scene="sent" crumbs={[HOME, { label: p.name, href: PATHS.project(p.id) }, { label: crumb }]}>
      <div className="two-columns">{left}{card}</div>
    </AppPage>
  );

  if (sent) {
    const emailed = r.delivery?.by === "email";
    return shell(
      emailed ? `Sent to ${p.client}` : "Ready to share", "Request sent",
      emailed ? `We emailed ${p.clientEmail}. You will get an email when there is an answer or a question.` : `Paste the portal link into your own message to ${p.client}. We did not send an email.`,
      <div className="flex min-w-0 flex-col gap-6">
        <Toast text={link.copied ? "Link copied" : null} />
        <CopyFailed link={link} text="Select it below and copy it yourself." />
        <Facts>
          <Fact label="Status">Waiting for the client</Fact>
          <Fact label={emailed ? "Sent" : "Ready since"}>{`${shortDate(r.delivery!.sentAt)}, ${clockTime(r.delivery!.sentAt)}`}</Fact>
        </Facts>
        <ActionBar>
          <Button asChild><Link href={PATHS.project(p.id)}>Back to project</Link></Button>
          <Button variant="outline" onClick={link.copy}><Copy aria-hidden />Copy link</Button>
        </ActionBar>
      </div>,
    );
  }
  const notSent = { title: "We could not send the email", text: "Your message is still here. Try again, or copy the link and send it yourself." };
  const locked = { title: "This request can no longer be sent", text: "It was changed in another window, or the project is closed or read-only. Go back to the project to see it." };
  const copyButton = (className: string) => <Button variant="outline" className={className} onClick={shareLink} busy={byLink.busy && "Getting the link…"}><Copy aria-hidden />Copy link instead</Button>;
  return shell(
    "Send to your client", "Send request", `${r.title}, ${money(r.cost, p.currency)} and ${extraDaysText(r.extraDays)}`,
    <Card as="div"><form {...f.form} className="flex min-w-0 flex-col gap-6">
      <div className="flex flex-col gap-4">
        <Field label="To" type="email" autoComplete="off" help="From the project. Changing it here also changes the project." {...f.field("to")} />
        <Field label="Message" multiline help="We add the request title and a link to it in the client portal." {...f.field("message")} />
      </div>
      <Problem problem={f.problem} messages={{ notSent, failed: notSent, locked }} />
      <Problem problem={byLink.problem} messages={{ locked, failed: { title: "We could not get the link ready", text: "Do not use the copied link yet. Your request is still a draft. Try again." } }} />
      <ActionBar>
        <Button type="submit" busy={f.busy && "Sending…"}><Send aria-hidden />Send email</Button>
        {copyButton("max-md:hidden")}
      </ActionBar>
      {copyButton("md:hidden")}
      <p className="text-small wrap-break-word text-muted-foreground">Replies to the email go to {replyTo}.</p>
    </form></Card>,
  );
}
