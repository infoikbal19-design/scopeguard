"use client";

import { Download } from "lucide-react";
import { useAction } from "@/hooks/use-action";
import { PATHS } from "@/lib/site";
import { Button } from "./ui/button";
import { Problem } from "./ui/inline-message";

async function download(path: string, name: string) {
  const response = await fetch(path);
  if (!response.ok) return { ok: false, problem: "failed" } as const;
  const link = document.createElement("a");
  link.href = URL.createObjectURL(await response.blob());
  link.download = `${name.replace(/[^\p{L}\p{N} -]/gu, "").trim() || "Project"} record.pdf`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
  return { ok: true } as const;
}

/** The button and its message are apart, because the message goes where it is noticed. `safe` says what did not change. */
export function useRecord({ id, name }: { id: string; name: string }, safe: string) {
  const pdf = useAction(download);
  return {
    problem: <Problem problem={pdf.problem} messages={{ failed: { title: "We could not make the PDF", text: `${safe} Try again.` } }} />,
    button: (label = "Download record", variant: "primary" | "outline" = "outline") => <Button variant={variant} busy={pdf.busy && "Making your PDF…"} onClick={() => pdf.run(PATHS.record(id), name)}><Download aria-hidden />{label}</Button>,
  };
}
