"use client";

import Link from "next/link";
import { signUpAction } from "@/app/actions/auth";
import { useForm } from "@/hooks/use-form";
import { PATHS } from "@/lib/site";
import { validateSignup } from "@/lib/validation";
import { AuthPage } from "../page-shell";
import { Button } from "../ui/button";
import { Checkbox, Field } from "../ui/field";
import { InlineMessage, Problem } from "../ui/inline-message";
import { inlineLink, TextLink } from "../ui/text-link";
import { Foot, GOOGLE_STOPPED, GoogleButton, PASSWORD_HELP, TOO_MANY, typed } from "./shared";

export function SignUp({ google, stopped }: { google: boolean; stopped: boolean }) {
  const f = useForm({ id: "signup", initial: { email: typed.email, password: "", terms: false }, validate: validateSignup, action: signUpAction, onOk: () => f.go(PATHS.confirmEmail) });
  const keepEmail = () => { typed.email = f.values.email; };
  return (
    <AuthPage scene="team" title="Sign up" text="Free for one active project. No card needed." foot={<Foot text="Already have an account?" href={PATHS.login}>Log in</Foot>}>
      {stopped && !f.problem && <InlineMessage tone="info" {...GOOGLE_STOPPED} />}
      <Problem problem={f.problem} messages={{
        emailUsed: {
          tone: "info", title: "This email already has an account", text: "Log in instead, or reset your password if you forgot it.",
          children: <><TextLink href={PATHS.login} onClick={keepEmail}>Log in</TextLink><TextLink href={PATHS.reset} onClick={keepEmail}>Reset password</TextLink></>,
        },
        tooMany: TOO_MANY,
        failed: { title: "We could not create your account", text: "Nothing was saved. Your details are still here. Try again." },
      }} />
      <GoogleButton show={google} />
      <form {...f.form} className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <Field label="Email" type="email" autoComplete="email" {...f.field("email")} />
          <Field label="Password" type="password" autoComplete="new-password" help={PASSWORD_HELP} {...f.field("password")} />
          <Checkbox {...f.checkbox("terms")}>
            I accept the <Link href={PATHS.terms} target="_blank" className={inlineLink}>terms</Link> and the <Link href={PATHS.privacy} target="_blank" className={inlineLink}>privacy policy</Link>
          </Checkbox>
        </div>
        <Button type="submit" busy={f.busy && "Creating your account…"}>Sign up</Button>
      </form>
    </AuthPage>
  );
}
