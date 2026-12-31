"use client";

import { logInAction } from "@/app/actions/auth";
import { useForm } from "@/hooks/use-form";
import { NAME, PATHS } from "@/lib/site";
import { validateLogin } from "@/lib/validation";
import { AuthPage } from "../page-shell";
import { Button } from "../ui/button";
import { Field } from "../ui/field";
import { InlineMessage, Problem } from "../ui/inline-message";
import { TextLink } from "../ui/text-link";
import { Foot, GOOGLE_STOPPED, GoogleButton, typed } from "./shared";

type Props = { google: boolean; stopped: boolean; next: string | null; expired: boolean };

export function LogIn({ google, stopped, next, expired }: Props) {
  const f = useForm({
    id: "login", initial: { email: typed.email, password: "" }, validate: validateLogin,
    action: async (values) => {
      const result = await logInAction(values, next);
      if (!result.ok) f.set("password", "");
      return result;
    },
    onOk: ({ to }) => f.go(to),
  });
  const wasWriting = next?.includes("/requests/new");
  return (
    <AuthPage scene="team" title="Log in" text={google ? "Use the email or Google account you signed up with." : "Use the email you signed up with."} foot={<Foot text={`New to ${NAME}?`} href={PATHS.signup}>Sign up</Foot>}>
      {expired && !f.problem && <InlineMessage tone="info" title="You were logged out" text={`You had been away for a while. Log in to go back to ${wasWriting ? "New request. Your draft is saved." : "the page you were on."}`} />}
      {stopped && !f.problem && <InlineMessage tone="info" {...GOOGLE_STOPPED} />}
      <Problem problem={f.problem} messages={{
        wrong: { title: "The email or password is not right", text: "Try again, or reset your password." },
        tooMany: { tone: "warning", title: "Too many tries", text: "Wait 15 minutes, or reset your password now." },
        failed: { title: "We could not log you in", text: "This is a problem on our side. Try again in a few minutes." },
      }} />
      <GoogleButton show={google} next={next} />
      <form {...f.form} className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <Field label="Email" type="email" autoComplete="email" {...f.field("email")} />
          <Field label="Password" type="password" autoComplete="current-password" {...f.field("password")} />
          <TextLink href={PATHS.reset} onClick={() => { typed.email = f.values.email; }}>Reset password</TextLink>
        </div>
        <Button type="submit" busy={f.busy && "Logging in…"}>Log in</Button>
      </form>
    </AuthPage>
  );
}
