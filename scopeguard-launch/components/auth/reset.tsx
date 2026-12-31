"use client";

import Link from "next/link";
import { useState } from "react";
import { askResetAction, resetPasswordAction } from "@/app/actions/auth";
import { useForm } from "@/hooks/use-form";
import { PATHS } from "@/lib/site";
import { validateEmail, validateNewPassword } from "@/lib/validation";
import { AuthPage } from "../page-shell";
import { Button, Buttons } from "../ui/button";
import { Field } from "../ui/field";
import { Problem } from "../ui/inline-message";
import { Foot, NOT_SENT, PASSWORD_HELP, typed } from "./shared";

const foot = <Foot text="Remembered it?" href={PATHS.login}>Log in</Foot>;
const notSent = { failed: { ...NOT_SENT, text: "Try again in a few minutes." } };

export function AskReset({ google }: { google: boolean }) {
  const [sent, setSent] = useState(false);
  const f = useForm({ id: "reset", initial: { email: typed.email }, validate: validateEmail, action: askResetAction, onOk: () => setSent(true) });
  if (sent) {
    return (
      <AuthPage scene="sent" title="Check your email" text={`If ${f.values.email.trim()} has an account, a link is on its way. It works for 1 hour.`}>
        <Problem problem={f.problem} messages={notSent} />
        {google && <p className="text-body text-muted-foreground">Signed up with Google? Log in with Google instead. There is no password to reset.</p>}
        <Buttons>
          <Button variant="outline" onClick={() => f.submit()} busy={f.busy && "Sending…"}>Send again</Button>
          <Button variant="quiet" asChild><Link href={PATHS.login}>Back to log in</Link></Button>
        </Buttons>
      </AuthPage>
    );
  }
  return (
    <AuthPage scene="idea" title="Reset your password" text="We will email you a link to choose a new one." foot={foot}>
      <Problem problem={f.problem} messages={notSent} />
      <form {...f.form} className="flex flex-col gap-6">
        <Field label="Email" type="email" autoComplete="email" {...f.field("email")} />
        <Button type="submit" busy={f.busy && "Sending…"}>Send link</Button>
      </form>
    </AuthPage>
  );
}

/** `email` is null when the link no longer works. */
export function NewPassword({ token, email }: { token: string; email: string | null }) {
  const [saved, setSaved] = useState(false);
  const f = useForm({ id: "new", initial: { password: "", repeat: "" }, validate: validateNewPassword, action: (values) => resetPasswordAction(values, token), onOk: () => setSaved(true) });
  if (saved) {
    return (
      <AuthPage scene="cheer" title="Your password is changed" text="Other devices were logged out. Use the new password from now on.">
        <Button asChild><Link href={PATHS.dashboard}>Go to dashboard</Link></Button>
      </AuthPage>
    );
  }
  if (!email || f.problem === "tooOld") {
    return (
      <AuthPage scene="lost" title="This link no longer works" text="It is more than 1 hour old, or it was used already. Your password has not changed." foot={foot}>
        <Button asChild><Link href={PATHS.reset}>Send a new link</Link></Button>
      </AuthPage>
    );
  }
  return (
    <AuthPage scene="idea" title="Choose a new password" text={`For ${email}.`}>
      <Problem problem={f.problem} messages={{ failed: { title: "We could not save your password", text: "Your old password still works. Try again." } }} />
      <form {...f.form} className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <Field label="New password" type="password" autoComplete="new-password" help={PASSWORD_HELP} {...f.field("password")} />
          <Field label="Type it again" type="password" autoComplete="new-password" {...f.field("repeat")} />
        </div>
        <Button type="submit" busy={f.busy && "Saving…"}>Save password</Button>
      </form>
    </AuthPage>
  );
}
