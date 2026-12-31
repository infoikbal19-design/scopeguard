"use client";

import { useEffect, useMemo, useState } from "react";
import { CloudCheck, CloudOff, Copy, ExternalLink, Lightbulb, Pencil, Trash2 } from "lucide-react";
import { deleteDraftAction, includeRequestAction } from "@/app/actions/work";
import { takeKept, useDraft } from "@/hooks/use-draft";
import { useAction } from "@/hooks/use-action";
import { useForm } from "@/hooks/use-form";
import { useLeaveGuard } from "@/hooks/use-leave-guard";
import { previewChange, suggestedCost } from "@/lib/calculations";
import { withIncluded } from "@/lib/notices";
import { PATHS } from "@/lib/site";
import { clockTime, currencySign, hoursText, longDate, money } from "@/lib/text";
import type { Improvement, LocalTime, Project, Totals } from "@/lib/types";
import { parseHours, priceOf, validateRequest, type RequestForm as Values } from "@/lib/validation";
import { Agreement } from "./agreement";
import { ClientCard } from "./client-card";
import { AppPage, HOME } from "./page-shell";
import { ActionBar } from "./ui/action-bar";
import { Card, Section } from "./ui/blocks";
import { Button } from "./ui/button";
import { ConfirmDialog, LeaveDialog } from "./ui/confirm-dialog";
import { Field } from "./ui/field";
import { InlineMessage, Problem, type Message } from "./ui/inline-message";
import { SegmentedControl } from "./ui/segmented-control";
import { TextLink } from "./ui/text-link";

type Props = {
  project: Project; current: Totals; today: string; initial: Values;
  /** Opened from the project's list. */
  draft: { id: string; savedAt: LocalTime } | null;
  copiedFrom: "declined" | "withdrawn" | null;
  /** The improvement that this request answers. */
  improvement: Improvement | null;
};

const REASON_HELP = { none: "Your client will see this if you send it.", in: "Your client will read this in the portal.", out: "Your client will see this." };

export function RequestForm({ project: p, current, today, initial, draft: opened, copiedFrom, improvement }: Props) {
  const validate = useMemo(() => validateRequest(today), [today]);
  const f = useForm({
    id: "request", initial, validate,
    action: async (values) => {
      const saved = await draft.save(values);
      return saved.ok && values.scope === "in" ? includeRequestAction(saved.id) : saved;
    },
    onOk: (_, values) => {
      const id = draft.id.current!;
      draft.stop();
      f.go(values.scope === "in" ? withIncluded(p.id, id) : PATHS.send(p.id, id));
    },
  });
  const v = f.values;
  const draft = useDraft(p.id, opened?.id ?? null, v, improvement?.id);
  const remove = useAction(deleteDraftAction);
  const [deleting, setDeleting] = useState(false);
  const guard = useLeaveGuard(draft.failed);
  const { setValues } = f;

  // Text from before they were logged out. sessionStorage exists only in the browser, so it is read after the first render.
  useEffect(() => { const kept = takeKept(p.id); if (kept) setValues(() => kept); }, [p.id, setValues]);

  const price = priceOf(v);
  const change = price && previewChange(current, price, p.currency);
  const hours = parseHours(v.hours);
  const suggestion = hours === null ? null : suggestedCost(hours, p.hourlyRate);
  const sum = suggestion !== null && `${hoursText(hours!)} × ${money(p.hourlyRate, p.currency)} an hour`;
  const costHelp = !sum ? undefined : Number(v.cost.replace(/,/g, "")) === suggestion ? `${sum}. You can change it.` : `Suggested: ${money(suggestion!, p.currency)}, from ${sum}.`;

  function setHours(text: string) {
    const n = parseHours(text);
    setValues((old) => ({ ...old, hours: text, cost: old.costEdited || n === null ? old.cost : String(suggestedCost(n, p.hourlyRate)) }));
  }
  async function deleteDraft() {
    const id = draft.id.current;
    draft.stop();
    if (id && (await remove.run(id))?.ok) { guard.release(); remove.go(PATHS.project(p.id)); }
  }

  const start: Message | null = improvement ? { tone: "idea", icon: Lightbulb, title: `From an improvement by ${improvement.name} on ${longDate(improvement.at)}`, text: "Your client’s words are filled in. They will see your answer next to their improvement." }
    : opened ? { tone: "info", icon: Pencil, title: `This is your draft from ${longDate(opened.savedAt)}`, text: "Your client has not seen it." }
    : copiedFrom && { tone: "info", icon: Copy, title: `Copied from a ${copiedFrom} request`, text: "Change what you need, then send it as a new request. The old one stays in the history." };

  return (
    <AppPage title="New request" text={`${p.name} for ${p.client}`} scene={start ? "idea" : "add"} crumbs={[HOME, { label: p.name, href: PATHS.project(p.id) }, { label: "New request" }]}>
      {start && <InlineMessage {...start} />}
      {/* On a phone the agreement comes between the client's words and the decision. */}
      <form {...f.form} className="two-columns lg:grid-rows-[auto_auto_1fr]">
        <Card>
          <Field label="What your client asked for" help="Paste their words as they wrote them." multiline {...f.field("clientMessage")} />
          <Field label="Title" autoComplete="off" {...f.field("title")} />
          <Field label="Date received" type="date" max={today} {...f.field("receivedOn")} />
        </Card>
        <div className="flex min-w-0 flex-col gap-8 max-lg:contents lg:row-span-3">
          <Agreement project={p} sideBySide />
          <div className="min-w-0 max-lg:order-1">
            {v.scope === "in" ? <InlineMessage tone="info" title="Your client does not need to answer" text={`${improvement ? `We will email ${improvement.name} that this is included.` : "They can read this and your reason in the portal."} The budget and deadline stay the same.`} /> : (
              <Section title="What your client will see" aside={draft.hasDraft && change && !draft.failed && <TextLink href={PATHS.preview(p.id, draft.id.current ?? "")} target="_blank">Preview page<ExternalLink aria-hidden /></TextLink>}>
                <ClientCard title={v.title.trim()} clientMessage={v.clientMessage.trim()} reason={v.reason.trim()} offer={{ state: "waiting", price, change }} />
              </Section>
            )}
          </div>
        </div>
        <Card>
          <SegmentedControl id="request-scope" label="Is this in the agreement?" options={[{ value: "in", label: "In scope" }, { value: "out", label: "Out of scope" }]} value={v.scope} error={f.errors.scope} onChange={(scope) => f.set("scope", scope)} />
          <Field label="Reason" multiline help={REASON_HELP[v.scope ?? "none"]} {...f.field("reason")} />
          {v.scope === "out" && (
            <>
              <div className="flex gap-4 max-[22rem]:flex-col">
                <Field label="Hours" inputMode="decimal" suffix="hours" autoComplete="off" {...f.field("hours")} onChange={setHours} />
                <Field label="Extra days" inputMode="numeric" suffix="days" autoComplete="off" {...f.field("extraDays")} />
              </div>
              <Field label="Cost" inputMode="decimal" prefix={currencySign(p.currency)} autoComplete="off" help={costHelp} {...f.field("cost")} onChange={(cost) => setValues((old) => ({ ...old, cost, costEdited: true }))} />
            </>
          )}
        </Card>
        <div className="flex min-w-0 flex-col gap-4 max-lg:order-2 lg:col-start-1">
          {draft.failed && !f.problem && <InlineMessage announce tone="warning" icon={CloudOff} title="Your draft is not saved" text="Keep this page open. We will save your draft when the connection is back." />}
          <Problem problem={f.problem} messages={{
            locked: { title: "This project can no longer be changed", text: "It may be closed or read-only. Copy your text if you want to keep it." },
            failed: { title: "We could not save this request", text: "Your text is still here. Try again, or copy it somewhere safe." },
          }} />
          <Problem problem={remove.problem} messages={{ failed: { title: "We could not delete this draft", text: "It is still in your project. Try again." } }} />
          <div className="flex flex-wrap items-center gap-4">
            <ActionBar><Button type="submit" busy={f.busy && "Saving…"}>{v.scope === "in" ? "Mark as included" : "Continue to send"}</Button></ActionBar>
            <p className={draft.failed ? "flex items-center gap-1 text-small text-destructive" : "flex items-center gap-1 text-small text-muted-foreground"}>
              {draft.failed ? <CloudOff aria-hidden className="size-4" /> : <CloudCheck aria-hidden className="size-4" />}
              {draft.failed ? "Not saved. Trying again" : draft.savedAt ?? opened ? `Draft saved at ${clockTime(draft.savedAt ?? opened!.savedAt)}` : "Draft saves as you type"}
            </p>
            {draft.hasDraft && <TextLink onClick={() => setDeleting(true)} className="max-md:ml-auto"><Trash2 aria-hidden />Delete draft</TextLink>}
          </div>
        </div>
      </form>
      <ConfirmDialog open={deleting} onOpenChange={setDeleting} scene="bye" on="blush" title="Delete this draft?" text="Your client has not seen it. This cannot be undone." cancel="Keep draft" confirm="Delete draft" danger onConfirm={deleteDraft} />
      <LeaveDialog {...guard} />
    </AppPage>
  );
}
