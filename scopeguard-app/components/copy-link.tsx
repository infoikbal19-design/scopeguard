"use client";

import { useEffect, useState } from "react";
import { CircleCheck, Copy } from "lucide-react";
import { reveal } from "@/lib/utils";
import { Button } from "./ui/button";
import { Field } from "./ui/field";
import { InlineMessage } from "./ui/inline-message";

const LINK_ID = "client-link";
export const clientPath = (requestId: string) => `/approve/${requestId}`;

export function useCopyLink(requestId: string) {
  const link = location.origin + clientPath(requestId);
  const [result, setResult] = useState<{ ok: boolean; at: number } | null>(null);

  async function copy() {
    let ok = true;
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      ok = false;
    }
    setResult({ ok, at: Date.now() });
  }

  useEffect(() => {
    if (!result) return;
    if (result.ok) {
      const timer = setTimeout(() => setResult(null), 4000);
      return () => clearTimeout(timer);
    }
    const field = document.getElementById(LINK_ID) as HTMLTextAreaElement | null;
    field?.focus();
    field?.select();
  }, [result]);

  return { link, copy, copied: result?.ok === true, failed: result?.ok === false };
}

export type CopyLink = ReturnType<typeof useCopyLink>;

export const LinkField = ({ link }: CopyLink) => <Field id={LINK_ID} label="Link for your client" value={link} readOnly />;
export const CopyButton = ({ copy, className }: CopyLink & { className?: string }) => (
  <Button onClick={copy} className={className}><Copy aria-hidden />Copy link</Button>
);
export const CopyFailed = () => <InlineMessage announce tone="error" title="We could not copy the link" text="Select it and copy it yourself. Your request is saved." />;

/** Always on the page, so that screen readers notice when the text appears. */
export function CopiedToast({ copied }: CopyLink) {
  return (
    <div role="status" className={copied ? undefined : "sr-only"}>
      {copied && (
        <div ref={reveal} data-motion className="flex w-fit animate-fade-in items-center gap-2 rounded-control border border-border bg-card px-4 py-3 text-body shadow-overlay">
          <CircleCheck aria-hidden className="size-5 text-success" />
          Link copied
        </div>
      )}
    </div>
  );
}
