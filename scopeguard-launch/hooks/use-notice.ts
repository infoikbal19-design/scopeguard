"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

/** A message for the page after a step, such as ?done=saved. It leaves the address at once, so a refresh or a bookmark does not repeat it. */
export function useNotice(name = "done") {
  const params = useSearchParams();
  const [notice] = useState(params.get(name));
  useEffect(() => {
    const url = new URL(location.href);
    if (!url.searchParams.has(name)) return;
    url.searchParams.delete(name);
    history.replaceState(null, "", url);
  }, [name]);
  return notice;
}
