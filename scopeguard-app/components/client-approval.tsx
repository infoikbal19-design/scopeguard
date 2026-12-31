"use client";

import { useParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { changeFor, currentTotals } from "@/lib/calculations";
import { answerRequest, useData, type Answer } from "@/lib/store";
import { approvedResult, longDate } from "@/lib/text";
import type { Change, ChangeRequest, Project } from "@/lib/types";
import { validateComment, validateName } from "@/lib/validation";
import { ClientCard } from "./client-card";
import { ClientPage, PageHeading, PageTitle } from "./page-shell";
import { Button } from "./ui/button";
import { Field } from "./ui/field";
import { InlineMessage, type Message } from "./ui/inline-message";
import { useIsPhone } from "./use-media";

const FORM_ID = "answer-form";
const detailsHref = (r: ChangeRequest) => `/projects/${r.projectId}?request=${r.id}`;

export function ClientApproval() {
  const { requestId } = useParams<{ requestId: string }>();
  const data = useData();
  const heading = useRef<HTMLHeadingElement>(null);
  const result = useRef<HTMLDivElement>(null);
  // Set after pressing a button here, so that focus moves to the outcome.
  const [outcome, setOutcome] = useState<"answered" | "closed" | null>(null);
  useEffect(() => { if (outcome) (result.current ?? heading.current)?.focus(); }, [outcome]);

  if (!data) return <ClientPage backHref="/">{null}</ClientPage>;
  const request = data.requests.find((r) => r.id === requestId);
  const project = data.projects.find((p) => p.id === request?.projectId);

  // An included request was never sent, so its address shows nothing either.
  if (!request || !project || request.status === "included") {
    return (
      <ClientPage backHref="/">
        <PageTitle>Request not found</PageTitle>
        <PageHeading titleRef={heading} title="Request not found" text="We could not find this request. New requests in this demo open only in the browser that created them." />
      </ClientPage>
    );
  }
  if (request.status === "withdrawn") {
    return (
      <ClientPage backHref={detailsHref(request)}>
        <PageTitle>Request withdrawn</PageTitle>
        <PageHeading titleRef={heading} title="Request withdrawn" text="The designer withdrew this request. You do not need to do anything." />
      </ClientPage>
    );
  }
  const change = changeFor(request, currentTotals(project, data.requests));
  if (request.status === "pending") return <Waiting request={request} project={project} change={change} onOutcome={setOutcome} />;

  return (
    <ClientPage backHref={detailsHref(request)}>
      <PageTitle>{`${request.status === "approved" ? "Approved" : "Declined"}: ${request.title}`}</PageTitle>
      <div className="flex flex-col gap-6">
        <Heading project={project} />
        <InlineMessage ref={result} {...answerMessage(request, change, outcome === "answered")} />
        <ClientCard {...request} state={request.status} price={request} change={change} />
      </div>
    </ClientPage>
  );
}

const Heading = ({ project }: { project: Project }) => <PageHeading title={`Extra work for ${project.name}`} text={`From your designer, for ${project.client}`} />;

function answerMessage(r: ChangeRequest, change: Change, justNow: boolean): Message {
  const date = longDate(r.answeredOn!);
  if (justNow && r.status === "approved") return { tone: "success", title: `Approved by ${r.answeredBy} on ${date}`, text: approvedResult(change, r) };
  if (justNow) return { tone: "info", title: `Declined on ${date}`, text: "The budget and deadline stay the same." };
  if (r.status === "approved") return { tone: "info", title: "This request was already answered", text: `${r.answeredBy} approved it on ${date}, so it cannot be changed.` };
  const comment = r.clientComment ? ` Your comment: “${r.clientComment}”` : "";
  return { tone: "info", title: "This request was already answered", text: `It was declined on ${date}, so it cannot be changed.${comment}` };
}

function Waiting({ request, project, change, onOutcome }: { request: ChangeRequest; project: Project; change: Change; onOutcome: (o: "answered" | "closed") => void }) {
  const phone = useIsPhone();
  const [declining, setDeclining] = useState(false);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [problem, setProblem] = useState<"failed" | "changed" | null>(null);
  const message = useRef<HTMLDivElement>(null);
  const moveFocus = useRef<string | null>(null);

  // Focus follows "Decline" to the comment, and "Go back" to Decline.
  useEffect(() => {
    if (moveFocus.current) document.getElementById(moveFocus.current)?.focus();
    moveFocus.current = null;
  }, [declining]);
  useEffect(() => { if (problem === "changed") message.current?.focus(); }, [problem]);

  function toggleDeclining(next: boolean) {
    moveFocus.current = next ? "comment" : "decline";
    setDeclining(next);
    setError(null);
    setProblem(null);
  }

  const check = () => (declining ? validateComment(comment) : validateName(name));

  function submit(e: FormEvent) {
    e.preventDefault();
    const invalid = check();
    setError(invalid);
    setProblem(null);
    if (invalid) {
      document.getElementById(declining ? "comment" : "name")?.focus();
      return;
    }
    const answer: Answer = declining ? { type: "decline", comment } : { type: "approve", name };
    const result = answerRequest(request.id, answer, change.before);
    if (result === "saved") onOutcome("answered");
    else if (result === "closed") onOutcome("closed");
    else setProblem(result);
  }

  const recheck = () => { if (error) setError(check()); };
  const kept = declining ? (comment.trim() ? "Your comment is still here. " : "") : "Your name is still here. ";

  // The main button is last on a phone and first on wider screens. They are
  // in the page in that order, so that the keyboard follows what is seen.
  const main = <Button key="main" type="submit" form={FORM_ID}>{declining ? "Decline request" : "Approve"}</Button>;
  const other = <Button key="other" id={declining ? "go-back" : "decline"} variant="outline" onClick={() => toggleDeclining(!declining)}>{declining ? "Go back" : "Decline"}</Button>;

  return (
    <ClientPage backHref={detailsHref(request)} bar={[other, main]}>
      <PageTitle>{`Extra work for ${project.name}`}</PageTitle>
      <div className="flex flex-col gap-6">
        <Heading project={project} />
        <ClientCard {...request} state="waiting" price={request} change={change} />
        <form id={FORM_ID} onSubmit={submit} noValidate className="flex flex-col gap-4">
          {declining ? (
            <Field id="comment" label="Comment for your designer (optional)" help="Your designer will see this." value={comment} onChange={setComment} onBlur={recheck} error={error} multiline />
          ) : (
            <>
              <p className="text-body">Work on this request starts only if you approve it.</p>
              <Field id="name" label="Your name" help="Your name is saved with your approval." value={name} onChange={setName} onBlur={recheck} error={error} autoComplete="name" />
            </>
          )}
          {problem === "failed" && <InlineMessage announce tone="error" title="We could not save your answer" text={`${kept}Try again.`} />}
          {problem === "changed" && <InlineMessage ref={message} tone="warning" title="The budget or deadline has changed since you opened this page" text="Check the new figures, then approve or decline." />}
          {!phone && <div className="flex flex-wrap gap-3">{[main, other]}</div>}
        </form>
      </div>
    </ClientPage>
  );
}
