"use client";

import { useEffect, useId, useState } from "react";
import { Link2 } from "lucide-react";
import { cn, focusOn } from "@/lib/utils";
import { control } from "./ui/field";
import { InlineMessage } from "./ui/inline-message";

/** The older way to copy. It works in browsers inside other apps, which often refuse the clipboard. */
function copyTheOldWay(text: string) {
  let taken = false;
  const fill = (e: ClipboardEvent) => { e.preventDefault(); e.stopImmediatePropagation(); e.clipboardData?.setData("text/plain", text); taken = true; };
  document.addEventListener("copy", fill, true);
  try { return document.execCommand("copy") && taken; } catch { return false; } finally { document.removeEventListener("copy", fill, true); }
}

/** Copies the portal's link. `copied` lasts 4 seconds. If the browser refuses, `failed` stays, and the link is shown and selected. */
export function useCopyLink(link: string) {
  const id = useId();
  const [result, setResult] = useState<{ ok: boolean } | null>(null);

  async function copy() {
    let ok = true;
    try { await navigator.clipboard.writeText(link); } catch { ok = copyTheOldWay(link); }
    setResult({ ok });
    return ok;
  }
  useEffect(() => {
    if (!result) return;
    if (!result.ok) return focusOn(id);
    const timer = setTimeout(() => setResult(null), 4000);
    return () => clearTimeout(timer);
  }, [result, id]);

  return { link, id, copy, clear: () => setResult(null), copied: result?.ok === true, failed: result?.ok === false };
}
type CopyLink = ReturnType<typeof useCopyLink>;

/** Shown without https://, but copied with it. */
export const LinkField = ({ link: { id, link }, className }: { link: CopyLink; className?: string }) => (
  <div className={cn("relative min-w-0", className)}>
    <Link2 aria-hidden className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-muted-foreground" />
    <input id={id} readOnly value={link} aria-label="Client portal link" onFocus={(e) => e.target.select()} className={cn(control(), "min-h-field truncate pr-3.5 pl-11")} />
  </div>
);

export const CopyFailed = ({ link, text }: { link: CopyLink; text: string }) => link.failed && (
  <><InlineMessage announce tone="error" title="We could not copy the link" text={text} /><LinkField link={link} /></>
);
