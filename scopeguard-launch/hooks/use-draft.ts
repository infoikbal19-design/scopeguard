"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { saveDraftAction } from "@/app/actions/work";
import { PATHS } from "@/lib/site";
import type { LocalTime } from "@/lib/types";
import type { RequestForm } from "@/lib/validation";
import { toLogin } from "./use-action";

const PAUSE = 800, RETRY = 5000;
type Saved = Awaited<ReturnType<typeof saveDraftAction>>;

/** Text that could not be saved before the login page opened. It waits in this tab until they are back. */
const KEPT = "unsaved-request";
export function takeKept(projectId: string): RequestForm | null {
  const kept = sessionStorage.getItem(KEPT);
  if (!kept) return null;
  const { project, form } = JSON.parse(kept);
  if (project !== projectId) return null;
  sessionStorage.removeItem(KEPT);
  return form;
}

/** Saves the form after each pause in typing. Saves go one at a time, so an older text never replaces a newer one. */
export function useDraft(projectId: string, startId: string | null, values: RequestForm, /** The draft answers this improvement. */ improvementId: string | null = null) {
  const id = useRef(startId);
  const latest = useRef(values);
  const savedText = useRef(JSON.stringify(values));
  const queue = useRef<Promise<unknown>>(Promise.resolve());
  const [hasDraft, setHasDraft] = useState(startId !== null);
  const [savedAt, setSavedAt] = useState<LocalTime | null>(null);
  const [failed, setFailed] = useState(false);

  /** Resolves to the draft's id once everything typed so far is saved. */
  const save = useCallback((form: RequestForm = latest.current): Promise<Saved> => {
    const next = queue.current.then(async (): Promise<Saved> => {
      const text = JSON.stringify(form);
      if (id.current && text === savedText.current) return { ok: true, id: id.current, savedAt: "" };
      const result = await saveDraftAction(projectId, id.current, form, improvementId);
      if (result.ok) {
        savedText.current = text;
        setSavedAt(result.savedAt);
        if (!id.current && location.pathname === PATHS.newRequest(projectId)) history.replaceState(null, "", PATHS.draft(projectId, result.id));
        id.current = result.id;
        setHasDraft(true);
      } else if (result.problem === "loggedOut") {
        sessionStorage.setItem(KEPT, JSON.stringify({ project: projectId, form }));
        toLogin();
      }
      setFailed(!result.ok && result.problem !== "loggedOut");
      return result;
    });
    queue.current = next.catch(() => setFailed(true));
    return next;
  }, [projectId, improvementId]);

  useEffect(() => {
    latest.current = values;
    if (JSON.stringify(values) === savedText.current) return;
    const timer = setTimeout(() => void save().catch(() => {}), PAUSE);
    return () => clearTimeout(timer);
  }, [values, save]);

  useEffect(() => {
    if (!failed) return;
    const again = () => void save().catch(() => {});
    const timer = setInterval(again, RETRY);
    addEventListener("online", again);
    return () => { clearInterval(timer); removeEventListener("online", again); };
  }, [failed, save]);

  // Leaving within the pause must not lose the last words.
  const stopped = useRef(false);
  useEffect(() => () => { if (!stopped.current && JSON.stringify(latest.current) !== savedText.current) void save().catch(() => {}); }, [save]);

  return { id, hasDraft, savedAt, failed, save, /** After deleting or finishing, nothing may be saved again. */ stop: () => { stopped.current = true; savedText.current = JSON.stringify(latest.current); setFailed(false); } };
}
