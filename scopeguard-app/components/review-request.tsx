"use client";

import { useParams, useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { currentTotals, previewChange, suggestedCost, today } from "@/lib/calculations";
import { createRequest, setIncludedMessage, useData, type NewRequest } from "@/lib/store";
import { hoursText, money } from "@/lib/text";
import type { ChangeRequest, Data, Project } from "@/lib/types";
import { FIELD_ORDER, parseCost, parseDays, parseHours, validateRequest, type FormErrors, type FormField, type RequestForm } from "@/lib/validation";
import { ClientCard } from "./client-card";
import { DesignerPage, NotFoundPage, PageHeading, PageTitle } from "./page-shell";
import { Agreement } from "./scope-list";
import { SentView } from "./sent-view";
import { Button } from "./ui/button";
import { Field } from "./ui/field";
import { InlineMessage } from "./ui/inline-message";
import { SegmentedControl } from "./ui/segmented-control";
import { useIsPhone, useTwoColumns } from "./use-media";

export function ReviewRequest() {
  const { id } = useParams<{ id: string }>();
  const data = useData();
  const [sent, setSent] = useState<ChangeRequest | null>(null);
  if (!data) return <DesignerPage>{null}</DesignerPage>;
  const project = data.projects.find((p) => p.id === id);
  if (!project) return <NotFoundPage kind="project" />;
  if (sent) return <SentView request={sent} project={project} data={data} />;
  return <RequestFormPage project={project} data={data} onSent={setSent} />;
}

const FORM_ID = "request-form";
const REASON_HELP = {
  none: "Your client will see this if you send it.",
  in: "Kept in the history. Your client is not asked.",
  out: "Your client will see this.",
};

function RequestFormPage({ project, data, onSent }: { project: Project; data: Data; onSent: (r: ChangeRequest) => void }) {
  const router = useRouter();
  const phone = useIsPhone();
  const twoColumns = useTwoColumns();
  const [form, setForm] = useState<RequestForm>(() => ({ clientMessage: "", title: "", receivedOn: today(), scope: null, reason: "", hours: "", extraDays: "", cost: "0" }));
  // Once the designer types a cost, it is theirs. Hours no longer change it.
  const [costEdited, setCostEdited] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const busy = useRef(false);

  const inScope = form.scope === "in";
  const hours = parseHours(form.hours);
  const cost = parseCost(form.cost);
  const days = parseDays(form.extraDays);
  const suggestion = suggestedCost(hours ?? 0, project.hourlyRate);

  function set<K extends FormField>(field: K, value: RequestForm[K]) {
    const next = { ...form, [field]: value };
    if (field === "hours" && !costEdited) next.cost = String(suggestedCost(parseHours(next.hours) ?? 0, project.hourlyRate));
    if (field === "cost") setCostEdited(true);
    setForm(next);
    if (field === "scope") setErrors({ ...errors, scope: undefined, hours: undefined, extraDays: undefined, cost: undefined });
  }

  /** After a failed try, each corrected field is checked when it is left. */
  function recheck(field: FormField) {
    if (errors[field]) setErrors({ ...errors, [field]: validateRequest(form)[field] });
  }

  const field = <K extends Exclude<FormField, "scope">>(name: K) => ({
    id: name,
    value: form[name],
    onChange: (value: string) => set(name, value as RequestForm[K]),
    onBlur: () => recheck(name),
    error: errors[name],
  });

  function submit(e: FormEvent) {
    e.preventDefault();
    if (busy.current) return;
    const found = validateRequest(form);
    setErrors(found);
    setFailed(false);
    const first = FIELD_ORDER.find((f) => found[f]);
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    const input: NewRequest = {
      projectId: project.id,
      title: form.title.trim(),
      clientMessage: form.clientMessage.trim(),
      receivedOn: form.receivedOn,
      scope: form.scope!,
      reason: form.reason.trim(),
      hours,
      cost: cost ?? 0,
      extraDays: days ?? 0,
    };
    busy.current = true;
    setSaving(true);
    // Lets the browser draw "Sending…" before saving. This adds no delay.
    setTimeout(() => {
      const request = createRequest(input);
      if (!request) {
        busy.current = false;
        setSaving(false);
        setFailed(true);
      } else if (inScope) {
        setIncludedMessage({ projectId: project.id, title: request.title });
        router.push(`/projects/${project.id}`);
      } else {
        onSent(request);
      }
    });
  }

  const savingText = inScope ? "Saving…" : "Sending…";
  const priced = hours !== null && cost !== null && days !== null;
  const button = (
    <Button type="submit" form={FORM_ID} aria-busy={saving} className="md:self-start">
      {saving ? savingText : inScope ? "Mark as included" : "Send for approval"}
    </Button>
  );
  const agreement = <Agreement project={project} sideBySide />;
  const preview = inScope ? (
    <InlineMessage tone="info" title="Your client will not be asked" text="This is recorded as included. The budget and deadline stay the same." />
  ) : (
    <section aria-labelledby="preview" className="flex flex-col gap-4">
      <h2 id="preview" className="text-heading font-semibold">What your client will see</h2>
      <ClientCard
        title={form.title.trim()}
        clientMessage={form.clientMessage.trim()}
        reason={form.reason.trim()}
        state="waiting"
        price={form.scope === "out" && priced ? { cost, extraDays: days } : null}
        change={form.scope === "out" && priced ? previewChange(currentTotals(project, data.requests), cost, days) : null}
      />
    </section>
  );

  return (
    <DesignerPage bar={button} crumbs={[{ label: "Dashboard", href: "/" }, { label: project.name, href: `/projects/${project.id}` }, { label: "New request" }]}>
      <PageTitle>{`New request, ${project.name}`}</PageTitle>
      <div className="flex flex-col gap-8">
        <PageHeading title="New request" text={`${project.name} for ${project.client}`} />
        <div className="grid gap-8 lg:grid-cols-[30fr_36fr] lg:gap-column-gap">
          <form id={FORM_ID} onSubmit={submit} noValidate className="flex min-w-0 flex-col gap-8">
            <div className="flex flex-col gap-4">
              <Field {...field("clientMessage")} label="What your client asked for" help="Paste their words as they wrote them." multiline />
              <Field {...field("title")} label="Title" autoComplete="off" />
              <Field {...field("receivedOn")} label="Date received" type="date" max={today()} />
            </div>
            {!twoColumns && agreement}
            <div className="flex flex-col gap-4">
              <SegmentedControl
                id="scope"
                label="Is this in the agreement?"
                options={[{ value: "in", label: "In scope" }, { value: "out", label: "Out of scope" }]}
                value={form.scope}
                onChange={(v) => set("scope", v)}
                error={errors.scope}
              />
              <Field {...field("reason")} label="Reason" help={REASON_HELP[form.scope ?? "none"]} multiline />
            </div>
            {form.scope === "out" && (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <Field {...field("hours")} label="Hours" inputMode="decimal" maxLength={7} suffix="hours" autoComplete="off" />
                  <Field {...field("extraDays")} label="Extra days" inputMode="numeric" maxLength={4} suffix="days" autoComplete="off" />
                </div>
                <Field
                  {...field("cost")}
                  label="Cost"
                  inputMode="decimal"
                  maxLength={10}
                  prefix="$"
                  autoComplete="off"
                  help={
                    costEdited && cost !== suggestion
                      ? `Suggested: ${money(suggestion)}, from ${hoursText(hours ?? 0)} × ${money(project.hourlyRate)} an hour.`
                      : `${hoursText(hours ?? 0)} × ${money(project.hourlyRate)} an hour. You can change it.`
                  }
                />
              </div>
            )}
            {!twoColumns && preview}
            {failed && <InlineMessage announce tone="error" title="We could not save this request" text="Your text is still here. Try again, or copy it somewhere safe." />}
            {!phone && button}
            <p role="status" className="sr-only">{saving && savingText}</p>
          </form>
          {twoColumns && (
            <div className="flex min-w-0 flex-col gap-8">
              {agreement}
              {/* Stays in view while the form scrolls, if the window is tall enough */}
              <div className="[@media(height>=48rem)]:sticky [@media(height>=48rem)]:top-6">{preview}</div>
            </div>
          )}
        </div>
      </div>
    </DesignerPage>
  );
}
