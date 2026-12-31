"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Navigation = EventTarget & { traverseTo(key: string): unknown };
type NavigateEvent = Event & { navigationType: string; destination: { key: string } };

/** Asks before unsaved text is lost: on a link, on Back, and when the tab is closed. */
export function useLeaveGuard(unsaved: boolean) {
  const router = useRouter();
  const leaving = useRef(false);
  const [leave, setLeave] = useState<(() => void) | null>(null);

  useEffect(() => {
    if (!unsaved) return;
    const ask = (go: () => void) => setLeave(() => () => { leaving.current = true; go(); });
    const onClose = (e: BeforeUnloadEvent) => { if (!leaving.current) e.preventDefault(); };
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (leaving.current || !link || link.target || link.origin !== location.origin || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault();
      e.stopPropagation();
      ask(() => router.push(link.pathname + link.search));
    };
    // Browsers without the Navigation API leave on Back without asking.
    const navigation = (window as { navigation?: Navigation }).navigation;
    const onNavigate = (event: Event) => {
      const e = event as NavigateEvent;
      if (leaving.current || e.navigationType !== "traverse" || !e.cancelable) return;
      e.preventDefault();
      ask(() => navigation!.traverseTo(e.destination.key));
    };
    addEventListener("beforeunload", onClose);
    document.addEventListener("click", onClick, true);
    navigation?.addEventListener("navigate", onNavigate);
    return () => {
      removeEventListener("beforeunload", onClose);
      document.removeEventListener("click", onClick, true);
      navigation?.removeEventListener("navigate", onNavigate);
    };
  }, [unsaved, router]);

  return { asking: leave !== null, stay: () => setLeave(null), leave: () => leave?.(), /** Call after saving. */ release: () => { leaving.current = true; } };
}
