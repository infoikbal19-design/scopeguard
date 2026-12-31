"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Tells the server the reader's time zone, and keeps a page ready for when there is no connection. */
export function BrowserSetup() {
  const router = useRouter();
  useEffect(() => {
    const zone = `zone=${encodeURIComponent(Intl.DateTimeFormat().resolvedOptions().timeZone)}`;
    if (!document.cookie.split("; ").includes(zone)) {
      document.cookie = `${zone}; path=/; max-age=31536000; samesite=lax`;
      router.refresh();
    }
    if (process.env.NODE_ENV === "production") navigator.serviceWorker?.register("/sw.js").catch(() => {});
  }, [router]);
  return null;
}
