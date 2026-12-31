"use client";

import { useCallback, useSyncExternalStore } from "react";

function useMedia(query: string) {
  const subscribe = useCallback((l: () => void) => {
    const m = matchMedia(query);
    m.addEventListener("change", l);
    return () => m.removeEventListener("change", l);
  }, [query]);
  return useSyncExternalStore(subscribe, () => matchMedia(query).matches, () => false);
}

/** Below 768 px: fixed bar, compact parts, main button on the right. */
export const useIsPhone = () => useMedia("(width < 48rem)");
/** From 1024 px: two columns. */
export const useTwoColumns = () => useMedia("(width >= 64rem)");
