"use client";

import Link from "next/link";
import { closeAccountAction } from "@/app/actions/account";
import { useForm } from "@/hooks/use-form";
import { PATHS } from "@/lib/site";
import { DownloadData, type DataFile } from "./download-data";
import { AppPage, AuthPage, HOME } from "./page-shell";
import { Card, MarkedList } from "./ui/blocks";
import { Button, Buttons } from "./ui/button";
import { Field } from "./ui/field";
import { InlineMessage, Problem } from "./ui/inline-message";

const RESULTS = ["Your projects, requests, answers and improvements are deleted.", "Client portals stop working. Clients keep the emails they already have.", "Any paid plan is cancelled now."];

export function CloseAccount({ email, waiting, file }: { email: string; waiting: { client: string; title: string }[]; file: DataFile }) {
  const mismatch = `Type ${email} exactly.`;
  const f = useForm({
    id: "close", initial: { email: "" },
    validate: ({ email: typed }) => (typed.trim().toLowerCase() === email ? {} : { email: mismatch }),
    action: ({ email: typed }) => closeAccountAction(typed), fieldProblems: { noMatch: { email: mismatch } },
    onOk: () => location.assign(PATHS.closeAccount),
  });
  return (
    <AppPage title="Close your account" text="This cannot be undone." scene="bye" width="narrow" crumbs={[HOME, { label: "Account", href: PATHS.account }, { label: "Close account" }]}>
      {waiting.length > 0 && (
        <InlineMessage tone="warning" title={waiting.length === 1 ? "One client has not answered yet" : `${waiting.length} requests have no answer yet`}
          text={waiting.length === 1 ? `If you close now, ${waiting[0].client} can no longer answer ${waiting[0].title}.` : "If you close now, your clients can no longer answer them."} />
      )}
      <MarkedList mark="plain" items={RESULTS} />
      <DownloadData title="Download your data first" file={file} />
      <Card as="div"><form {...f.form} className="flex flex-col gap-6">
        <Field label="Type your email to confirm" type="email" autoComplete="off" help={email} {...f.field("email")} />
        <Problem problem={f.problem} messages={{ failed: { title: "We could not close your account", text: "Nothing was deleted. Try again." } }} />
        <Buttons>
          <Button type="submit" variant="danger" busy={f.busy && "Closing…"}>Close my account</Button>
          <Button variant="outline" asChild><Link href={PATHS.account}>Keep my account</Link></Button>
        </Buttons>
      </form></Card>
    </AppPage>
  );
}

export const AccountClosed = ({ email }: { email: string }) => (
  <AuthPage scene="bye" title="Your account is closed" text={`We sent a last email to ${email}. Client portals no longer work.`}>
    <Button variant="outline" asChild><a href={PATHS.home}>Go to the website</a></Button>
  </AuthPage>
);
