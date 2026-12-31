"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { PATHS } from "@/lib/site";

type Outcome = { ok: true } | { ok: false; problem: string };
type ProblemOf<R> = R extends { ok: false; problem: infer P } ? P : never;

/** They come back to the same page after logging in. A full load, because everything in the browser's memory is out of date. */
// eslint-disable-next-line @next/next/no-location-assign-relative-destination
export const toLogin = () => location.assign(`${PATHS.login}?expired=1&next=${encodeURIComponent(location.pathname + location.search)}`);

/** Runs a server action. It remembers if it is busy and what went wrong, and a second press does nothing.
    "failed" means that the server did not answer. */
export function useAction<A extends unknown[], R extends Outcome>(action: (...args: A) => Promise<R>) {
  const router = useRouter();
  const running = useRef(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<ProblemOf<R> | "failed" | null>(null);
  const [moving, startMoving] = useTransition();

  async function run(...args: A): Promise<R | null> {
    if (running.current) return null;
    running.current = true;
    setBusy(true);
    setProblem(null);
    let result: R | null = null;
    try { result = await action(...args); } catch {}
    running.current = false;
    setBusy(false);
    if (result && !result.ok && result.problem === "loggedOut") toLogin();
    else if (!result?.ok) setProblem(result ? (result as unknown as { problem: ProblemOf<R> }).problem : "failed");
    return result;
  }

  return {
    run, problem, clear: () => setProblem(null),
    /** Still true while the next page loads, so that the button does not come back for a moment. */
    busy: busy || moving,
    go: (path: string) => startMoving(() => router.push(path)),
    refresh: () => startMoving(() => router.refresh()),
  };
}
