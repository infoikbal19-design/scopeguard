"use client";

import Link from "next/link";
import { useState } from "react";
import { askNewEmailAction, cancelNewEmailAction, changePasswordAction, saveEmailChoicesAction, sendNewEmailLinkAction } from "@/app/actions/account";
import { useAction } from "@/hooks/use-action";
import { useForm } from "@/hooks/use-form";
import { PATHS } from "@/lib/site";
import { validateChangeEmail, validateChangePassword, type BusinessForm as Business } from "@/lib/validation";
import { PASSWORD_HELP, sendingProblems, TOO_MANY } from "./auth/shared";
import { BusinessForm } from "./business-form";
import { DownloadData, type DataFile } from "./download-data";
import { Portrait } from "./art";
import { LogOut } from "./log-out";
import { AppPage, HOME } from "./page-shell";
import { Card, Toast } from "./ui/blocks";
import { Button } from "./ui/button";
import { Checkbox, Field } from "./ui/field";
import { InlineMessage, Problem } from "./ui/inline-message";
import { TextLink } from "./ui/text-link";

type Props = {
  email: string; newEmail: string | null; hasPassword: boolean; business: Business;
  answers: boolean; noAnswer: boolean; planText: string; file: DataFile;
};

export function AccountPage(a: Props) {
  const [saved, setSaved] = useState(false);
  return (
    <AppPage
      title="Account" text={a.email} crumbs={[HOME, { label: "Account" }]}
      avatar={<Portrait of="designer" className="size-14 md:size-18" />} actions={<span className="max-md:hidden"><LogOut button /></span>}
    >
      <div className="grid items-start gap-6 md:gap-8 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-6">
          <Card title="Business" text="Clients see your business name.">
            <BusinessForm
              initial={a.business} help={{ currency: "Used for new projects. Existing projects keep theirs." }} button="Save changes"
              failed={{ title: "We could not save your changes", text: "Your text is still here. Try again." }} onSaved={() => setSaved(true)}
            ><Toast text={saved ? "Changes saved" : null} /></BusinessForm>
          </Card>
          <Card title="Email and password"><Login {...a} /></Card>
        </div>
        <div className="flex min-w-0 flex-col gap-6">
          <EmailChoices answers={a.answers} noAnswer={a.noAnswer} />
          <Card title="Plan" text={a.planText}><Button variant="outline" asChild className="w-fit"><Link href={PATHS.plans}>See plans</Link></Button></Card>
          <DownloadData title="Your data" file={a.file} />
          <Card title="Close account" text="Your data is deleted and client portals stop working."><Button variant="outline" asChild className="w-fit"><Link href={PATHS.closeAccount}>Close account</Link></Button></Card>
        </div>
      </div>
      <div className="flex flex-col md:hidden"><LogOut button /></div>
    </AppPage>
  );
}

const Plain = ({ label, children }: { label: string; children: string }) => <div><p className="text-small font-medium">{label}</p><p className="text-body wrap-break-word">{children}</p></div>;

function Login({ email, newEmail, hasPassword }: Props) {
  const [open, setOpen] = useState<"email" | "password" | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const again = useAction(sendNewEmailLinkAction);
  const cancel = useAction(cancelNewEmailAction);
  if (!hasPassword) {
    return <><Plain label="Email">{email}</Plain><p className="text-body text-muted-foreground">You log in with Google. To use a password as well, or to change your email, choose a password first.</p><TextLink href={PATHS.reset}>Choose a password</TextLink></>;
  }
  const start = (what: typeof open) => { setDone(null); setOpen(what); };
  return (
    <>
      {open === "email" ? <ChangeEmail onClose={() => setOpen(null)} /> : (
        <div className="flex flex-col gap-2">
          <Plain label="Email">{email}</Plain>
          {newEmail ? (
            <InlineMessage tone="warning" title="Confirm your new email" text={`Open the link we sent to ${newEmail}. Until then, we use your old address.`}>
              <TextLink onClick={async () => { if ((await again.run())?.ok) setDone("New link sent"); }}>{again.busy ? "Sending…" : "Send again"}</TextLink>
              <TextLink onClick={async () => { if ((await cancel.run())?.ok) cancel.refresh(); }}>Cancel change</TextLink>
            </InlineMessage>
          ) : <TextLink onClick={() => start("email")}>Change email</TextLink>}
          <Problem problem={again.problem} messages={sendingProblems} />
        </div>
      )}
      {open === "password" ? <ChangePassword onClose={() => setOpen(null)} onDone={() => { setOpen(null); setDone("Password changed. Other devices were logged out"); }} />
        : <div className="flex flex-col"><p className="text-small font-medium">Password</p><TextLink onClick={() => start("password")}>Change password</TextLink></div>}
      <Toast text={done} />
    </>
  );
}

const wrongPassword = "This is not your current password.";
const FormButtons = ({ busy, label, onClose }: { busy: string | false; label: string; onClose: () => void }) => (
  <div className="flex flex-wrap gap-3"><Button type="submit" busy={busy}>{label}</Button><Button variant="quiet" onClick={onClose}>Cancel</Button></div>
);

function ChangeEmail({ onClose }: { onClose: () => void }) {
  const f = useForm({
    id: "new-email", initial: { email: "", password: "" }, validate: validateChangeEmail, action: askNewEmailAction,
    fieldProblems: { wrongPassword: { password: wrongPassword }, emailUsed: { email: "This email already has an account. Use another address." } },
    onOk: () => { onClose(); f.refresh(); },
  });
  return (
    <form {...f.form} className="flex flex-col gap-4">
      <Field label="New email" type="email" autoComplete="email" help="We will send a link to this address to confirm it." {...f.field("email")} />
      <Field label="Your password" type="password" autoComplete="current-password" {...f.field("password")} />
      <Problem problem={f.problem} messages={sendingProblems} />
      <FormButtons busy={f.busy && "Sending…"} label="Send link" onClose={onClose} />
    </form>
  );
}

function ChangePassword({ onClose, onDone }: { onClose: () => void; onDone: () => void }) {
  const f = useForm({ id: "new-password", initial: { current: "", password: "" }, validate: validateChangePassword, action: changePasswordAction, fieldProblems: { wrongPassword: { current: wrongPassword } }, onOk: onDone });
  return (
    <form {...f.form} className="flex flex-col gap-4">
      <Field label="Current password" type="password" autoComplete="current-password" {...f.field("current")} />
      <Field label="New password" type="password" autoComplete="new-password" help={PASSWORD_HELP} {...f.field("password")} />
      <Problem problem={f.problem} messages={{ tooMany: TOO_MANY, failed: { title: "We could not save your password", text: "Your old password still works. Try again." } }} />
      <FormButtons busy={f.busy && "Saving…"} label="Save password" onClose={onClose} />
    </form>
  );
}

function EmailChoices(start: { answers: boolean; noAnswer: boolean }) {
  const [on, setOn] = useState(start);
  const save = useAction(saveEmailChoicesAction);
  async function change(next: typeof on) {
    if (save.busy) return;
    setOn(next);
    if (!(await save.run(next.answers, next.noAnswer))?.ok) setOn(on);
  }
  return (
    <Card title="Emails to you" text="Emails about your account and payments are always sent.">
      <div className="flex flex-col">
        <Checkbox id="email-answers" checked={on.answers} onChange={(answers) => change({ ...on, answers })}>A client answered, asked a question or suggested an improvement</Checkbox>
        <Checkbox id="email-no-answer" checked={on.noAnswer} onChange={(noAnswer) => change({ ...on, noAnswer })}>No answer after 3 days</Checkbox>
      </div>
      <Problem problem={save.problem} messages={{ failed: { title: "We could not save your choice", text: "Nothing has changed. Try again." } }} />
    </Card>
  );
}
