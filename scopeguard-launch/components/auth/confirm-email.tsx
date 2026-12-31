"use client";

import { useEffect, useState } from "react";
import { correctEmailAction, isConfirmedAction, sendConfirmationAction } from "@/app/actions/auth";
import { useAction } from "@/hooks/use-action";
import { useForm } from "@/hooks/use-form";
import { PATHS } from "@/lib/site";
import { validateEmail } from "@/lib/validation";
import { LogOut } from "../log-out";
import { AuthPage } from "../page-shell";
import { Button, Buttons } from "../ui/button";
import { Field } from "../ui/field";
import { InlineMessage, Problem } from "../ui/inline-message";
import { sendingProblems } from "./shared";

/** `oldLink` when they came from an email whose link no longer works. */
export function ConfirmEmail({ email, oldLink = false }: { email: string; oldLink?: boolean }) {
  const [address, setAddress] = useState(email);
  const [view, setView] = useState<"start" | "sent" | "change">("start");
  const [waiting, setWaiting] = useState(false);
  const send = useAction(sendConfirmationAction);
  const { go } = send;

  function sent() { setView("sent"); setWaiting(true); }
  const change = useForm({
    id: "change", initial: { email: address }, validate: validateEmail, action: correctEmailAction,
    fieldProblems: { emailUsed: { email: "This email already has an account. Use another address, or log in." } },
    onOk: (_, values) => { setAddress(values.email.trim()); setView("start"); },
  });

  useEffect(() => {
    if (!waiting) return;
    const timer = setTimeout(() => setWaiting(false), 60_000);
    return () => clearTimeout(timer);
  }, [waiting]);

  // The link may be opened on another device, so this page looks for it.
  useEffect(() => {
    let looking = false;
    const timer = setInterval(async () => {
      if (looking || document.hidden) return;
      looking = true;
      try { if ((await isConfirmedAction()).confirmed) { clearInterval(timer); go(PATHS.welcome); } } catch {} // Tries again soon
      looking = false;
    }, 4000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `go` only uses the router
  }, []);

  if (view === "change") {
    return (
      <AuthPage scene="sent" title="Change your email address" text="We will send a new link to this address.">
        <Problem problem={change.problem} messages={sendingProblems} />
        <form {...change.form} className="flex flex-col gap-6">
          <Field label="Email" type="email" autoComplete="email" {...change.field("email")} />
          <Buttons>
            <Button type="submit" busy={change.busy && "Sending…"}>Save and send link</Button>
            <Button variant="outline" onClick={() => { change.clear(); setView("start"); }}>Go back</Button>
          </Buttons>
        </form>
      </AuthPage>
    );
  }
  const old = oldLink && view === "start" && address === email;
  const buttons = (
    <Buttons>
      {!waiting && <Button busy={send.busy && "Sending…"} onClick={async () => { if ((await send.run())?.ok) sent(); }}>Send a new link</Button>}
      <Button variant="outline" onClick={() => { send.clear(); setView("change"); }}>Change address</Button>
    </Buttons>
  );
  return (
    <AuthPage
      scene={old ? "lost" : "sent"}
      title={old ? "This link no longer works" : "Check your email"}
      text={old ? `It is more than 24 hours old, or a newer link was sent to ${address}.` : `We sent a link to ${address}. Open it to confirm your address. The link works for 24 hours.`}
      foot={<>Not you? <LogOut /></>}
    >
      {view === "sent" && !send.problem && <InlineMessage announce tone="success" title="New link sent" text="Use the newest email. Older links no longer work." />}
      <Problem problem={send.problem} messages={sendingProblems} />
      {!old && <p className="text-body text-muted-foreground">Nothing there? Look in your spam folder first.</p>}
      {waiting && <p className="text-small text-muted-foreground">You can ask for another link in 1 minute.</p>}
      {buttons}
    </AuthPage>
  );
}
