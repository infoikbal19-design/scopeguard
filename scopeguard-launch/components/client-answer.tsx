"use client";

import { useState } from "react";
import { ChevronLeft, MessageCircle, RefreshCw } from "lucide-react";
import Link from "next/link";
import { approveAction, askAction, declineAction } from "@/app/actions/client";
import { useForm } from "@/hooks/use-form";
import { LIMITS, PATHS } from "@/lib/site";
import { longDate, longDateTime, quote } from "@/lib/text";
import { focusOn } from "@/lib/utils";
import { validateApprove, validateDecline, validateQuestion } from "@/lib/validation";
import type { PortalRequestData } from "@/server/portal";
import type { SceneName } from "./art";
import { ClientCard, Part } from "./client-card";
import { MessageThread } from "./message-thread";
import { ClientPage } from "./page-shell";
import { BackToPortal, DeadLink, MailLink, portalFoot, viewingAs } from "./portal-parts";
import { ActionBar } from "./ui/action-bar";
import { Card, Section } from "./ui/blocks";
import { Button } from "./ui/button";
import { Field } from "./ui/field";
import { InlineMessage, Problem, type Message } from "./ui/inline-message";
import { TextLink } from "./ui/text-link";

const SCENES: Record<PortalRequestData["request"]["status"], SceneName> = { pending: "wait", approved: "cheer", declined: "calm", withdrawn: "calm", included: "cheer" };

type Props = {
  data: PortalRequestData;
  /** "client" can answer. The designer sees the same page without buttons, and the preview has buttons that do nothing. */
  viewer: "client" | "designer" | "preview";
  /** Where the designer goes back to. */
  back?: string;
};

export function ClientAnswer({ data: d, viewer, back }: Props) {
  const r = d.request;
  const [view, setView] = useState<"answer" | "ask" | "decline">("answer");
  const [news, setNews] = useState<"answered" | "asked" | "changed" | "gone" | null>(null);
  const answered = (problem?: string) => {
    if (problem === "failed" || problem === "tooMany" || problem === "invalid") return;
    setNews(problem === "changed" || problem === "gone" ? problem : problem ? null : "answered");
    if (problem === "gone") return;
    setView("answer");
    f.clear();
    f.refresh();
  };
  const f = useForm({
    id: "approve", initial: { name: r.messages.findLast((m) => m.from === "client")?.name ?? "" }, validate: validateApprove,
    action: async (values) => { const result = await approveAction(values, d.token, r.id, r.change!.before); if (!result.ok) queueMicrotask(() => answered(result.problem)); return result; },
    onOk: () => answered(),
  });
  const show = (next: typeof view) => { setView(next); focusOn(next === "answer" ? "approve-name" : next === "ask" ? "question-question" : "decline-comment"); };

  const preview = viewer === "preview";
  const open = r.status === "pending" && viewer !== "designer" && !d.closedAt;
  const contact = <MailLink to={d} />;
  const replied = r.messages.at(-1)?.from === "designer";

  const message = ((): Message | null => {
    if (viewer === "designer") return viewingAs(d.business, r.status === "pending" ? "Your client also sees buttons to answer." : "Your client sees this page.", back!);
    if (r.status === "included") return { tone: "success", title: "This is included, at no extra cost", text: "You do not need to do anything. The budget and deadline stay the same." };
    const a = r.answer;
    const told = `We emailed a copy to ${d.clientEmail}.`;
    const same = `You do not need to do anything. To ${r.status === "approved" ? "change something" : "talk about it again"}, contact ${d.business}.`;
    if (r.status === "approved") {
      return news === "answered"
        ? { tone: "success", title: `Approved on ${longDateTime(a!.at)}`, text: `${d.business} has been told and can start this work. ${told}` }
        : { tone: "success", title: `${a!.by} approved this on ${longDateTime(a!.at)}`, text: same, children: contact };
    }
    if (r.status === "declined") {
      return news === "answered"
        ? { tone: "info", title: `You declined this on ${longDateTime(a!.at)}`, text: `${d.business} has been told. ${told}` }
        : { tone: "info", title: `This was declined on ${longDateTime(a!.at)}`, text: same, children: contact };
    }
    if (r.status === "withdrawn") return { tone: "info", title: `${d.business} withdrew this request`, text: "You do not need to answer it.", children: contact };
    if (news === "changed") return { tone: "warning", icon: RefreshCw, title: "The budget or deadline has changed", text: "Another request was approved after you opened this page. Check the new figures, then answer." };
    if (replied) return { tone: "info", icon: MessageCircle, title: `${d.business} replied to your question`, text: "Read the reply below, then answer the request." };
    return null;
  })();

  const bar = preview && (
    <header className="border-b border-border bg-muted px-4 md:px-8">
      <div className="mx-auto flex max-w-page items-center justify-between gap-3">
        <p className="text-small text-muted-foreground">Preview.<span className="max-md:hidden"> This is what your client will see.</span> <span className="md:hidden">Not sent yet.</span><span className="max-md:hidden">It is not sent yet.</span></p>
        <TextLink href={back!}><ChevronLeft aria-hidden />Back to request</TextLink>
      </div>
    </header>
  );
  const problems = { failed: { title: "We could not save your answer", text: "Nothing has been approved yet. Check your connection, then try again." } };
  const settled = view === "answer";

  const included = r.status === "included";
  const title = `${included ? "Your request" : "Extra work"} for ${d.project}`;
  if (news === "gone") return <DeadLink text="Your answer was not saved. Check with the person who sent you the link." />;

  return (
    <ClientPage
      title={title} text={`${included ? "Answered by" : "From"} ${d.business}, for ${d.client}`} bar={bar} foot={portalFoot(d.business)}
      scene={view === "ask" ? "idea" : view === "decline" ? "calm" : SCENES[r.status]} back={!preview && <BackToPortal token={d.token} />}
    >
      {message && settled && <InlineMessage key={r.status + news} announce={news !== null} {...message} />}
      {settled && open && r.suggested && <InlineMessage tone="idea" title={`You suggested this on ${longDate(r.suggested.at)}`} text={`${d.business} looked at it and sent you this price.`} />}
      <ClientCard
        title={r.title} clientMessage={r.clientMessage} reason={r.status === "withdrawn" ? undefined : r.reason}
        offer={r.price && r.change ? { state: r.status === "approved" || r.status === "declined" ? r.status : "waiting", price: r.price, change: r.change } : undefined}
      />
      {settled && r.status === "declined" && r.answer?.comment && <Part label="Your comment">{quote(r.answer.comment)}</Part>}
      {settled && news === "asked" && r.status === "pending" && !replied && <InlineMessage announce tone="success" title="Your question was sent" text={`${d.business} will reply here, and we will email you.`} />}
      {settled && r.messages.length > 0 && r.status !== "withdrawn" && (
        <Section title="Questions"><MessageThread messages={r.messages} reader="client" /></Section>
      )}

      {settled && !open && viewer === "client" && <Button variant="outline" asChild className="md:w-fit"><Link href={PATHS.portal(d.token)}>See the whole project</Link></Button>}

      {open && view === "answer" && (
        <>
          <Card as="div"><form {...f.form} onSubmit={preview ? (e) => e.preventDefault() : f.submit} className="flex flex-col gap-4">
            <p className="text-body">Work on this request starts only if you approve it.</p>
            <Field label="Your name" autoComplete="name" help="Your name is saved with your approval." disabled={preview} {...f.field("name")} />
            <Problem problem={f.problem} messages={problems} />
            <ActionBar>
              <Button type="submit" busy={f.busy && "Sending…"} aria-disabled={preview || undefined}>Approve</Button>
              <Button variant="outline" aria-disabled={preview || undefined} onClick={preview ? undefined : () => show("decline")}>Decline</Button>
            </ActionBar>
          </form></Card>
          <div>
            <p className="text-small text-muted-foreground">Not sure yet?</p>
            <TextLink aria-disabled={preview || undefined} onClick={preview ? undefined : () => show("ask")}><MessageCircle aria-hidden />Ask {d.business} a question</TextLink>
          </div>
        </>
      )}
      {open && view === "ask" && <AskForm business={d.business} name={f.values.name} token={d.token} id={r.id} onBack={() => show("answer")} onClosed={answered} onSent={(name) => { f.set("name", name); setNews("asked"); setView("answer"); f.refresh(); }} />}
      {open && view === "decline" && <DeclineForm data={d} onBack={() => show("answer")} onDone={answered} />}
    </ClientPage>
  );
}

function AskForm({ business, name, token, id, onBack, onSent, onClosed }: { business: string; name: string; token: string; id: string; onBack: () => void; onSent: (name: string) => void; onClosed: (problem: string) => void }) {
  const f = useForm({
    id: "question", initial: { name, question: "" }, validate: validateQuestion,
    action: async (values) => { const result = await askAction(values, token, id); if (!result.ok) onClosed(result.problem); return result; },
    onOk: (_, values) => onSent(values.name),
  });
  return (
    <Card title={`Ask ${business} a question`} text="You can still approve or decline after you get a reply.">
      <form {...f.form} className="flex flex-col gap-4">
        <Field label="Your name" autoComplete="name" {...f.field("name")} />
        <Field label="Your question" multiline help={`Up to ${LIMITS.message} characters.`} {...f.field("question")} />
        <Problem problem={f.problem} messages={{ tooMany: { tone: "warning", title: "Too many questions", text: "Wait an hour, or write to them by email." }, failed: { title: "We could not send your question", text: "Your text is still here. Try again." } }} />
        <ActionBar>
          <Button type="submit" busy={f.busy && "Sending…"}>Send question</Button>
          <Button variant="outline" onClick={onBack}>Go back</Button>
        </ActionBar>
      </form>
    </Card>
  );
}

function DeclineForm({ data: d, onBack, onDone }: { data: PortalRequestData; onBack: () => void; onDone: (problem?: string) => void }) {
  const f = useForm({
    id: "decline", initial: { comment: "" }, validate: validateDecline,
    action: async (values) => { const result = await declineAction(values, d.token, d.request.id, d.request.change!.before); if (!result.ok) onDone(result.problem); return result; },
    onOk: () => onDone(),
  });
  return (
    <Card title="Decline this request?" text="The budget and deadline stay as they are now. You cannot change this answer later.">
      <form {...f.form} className="flex flex-col gap-4">
        <Field label="Comment (optional)" multiline help={`${d.business} will see this. Up to ${LIMITS.message} characters.`} {...f.field("comment")} />
        <Problem problem={f.problem} messages={{ failed: { title: "We could not save your answer", text: "Nothing has been declined yet. Check your connection, then try again." } }} />
        <ActionBar>
          <Button type="submit" busy={f.busy && "Sending…"}>Decline request</Button>
          <Button variant="outline" onClick={onBack}>Go back</Button>
        </ActionBar>
      </form>
    </Card>
  );
}
