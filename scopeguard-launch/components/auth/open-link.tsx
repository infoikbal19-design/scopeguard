"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { confirmAddressAction } from "@/app/actions/auth";
import { useAction } from "@/hooks/use-action";
import { PATHS } from "@/lib/site";
import { AuthPage } from "../page-shell";
import { Button } from "../ui/button";

/** Opened from an email. The browser confirms the address, because some inboxes open links just to check them. */
export function OpenLink({ token }: { token: string }) {
  const confirm = useAction(confirmAddressAction);
  const { run, go } = confirm;
  const started = useRef(false);
  const [done, setDone] = useState<{ kind: "confirm" | "change"; mine: boolean } | null>(null);

  const open = useCallback(async () => {
    const result = await run(token);
    if (!result?.ok) return;
    if (result.kind === "confirm" && result.mine) go(PATHS.welcome);
    else setDone(result);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once for each link
  }, [token]);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void open();
  }, [open]);

  if (done) {
    return (
      <AuthPage scene="cheer" title={done.kind === "change" ? "Your new email is confirmed" : "Your email is confirmed"} text={done.mine ? "Use it from now on to log in." : "Log in to continue. If you signed up on another device, you can go on there."}>
        <Button asChild><a href={done.mine ? PATHS.account : PATHS.login}>{done.mine ? "Go to account" : "Log in"}</a></Button>
      </AuthPage>
    );
  }
  if (confirm.problem === "failed") {
    return <AuthPage scene="oops" title="We could not confirm your email" text="Check your connection, then try again."><Button onClick={open}>Try again</Button></AuthPage>;
  }
  return confirm.problem ? <LinkTooOld /> : <AuthPage scene="sent" title="Confirming your email" text="This takes a moment." />;
}

export function LinkTooOld() {
  return (
    <AuthPage scene="lost" title="This link no longer works" text="It is more than 24 hours old, was used already, or a newer link was sent. Log in to get a new one.">
      <Button asChild><a href={PATHS.login}>Log in</a></Button>
    </AuthPage>
  );
}
