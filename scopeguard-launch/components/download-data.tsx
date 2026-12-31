"use client";

import { Download } from "lucide-react";
import { makeExportAction } from "@/app/actions/account";
import { useAction } from "@/hooks/use-action";
import { DAYS_EXPORT_KEPT, PATHS } from "@/lib/site";
import { longDate } from "@/lib/text";
import type { LocalTime } from "@/lib/types";
import { Card } from "./ui/blocks";
import { Button } from "./ui/button";
import { InlineMessage, Problem } from "./ui/inline-message";

export type DataFile = { id: string; madeAt: LocalTime } | null;

/** On the Account page, and again before closing the account. */
export function DownloadData({ title, file }: { title: string; file: DataFile }) {
  const make = useAction(makeExportAction);
  const start = async () => { if ((await make.run())?.ok) make.refresh(); };
  return (
    <Card title={title} text="Every project, request, answer and improvement, in one file.">
      <Problem problem={make.problem} messages={{ failed: { title: "We could not prepare your file", text: "Your data is safe. Try again." } }} />
      {make.busy ? <InlineMessage announce tone="info" title="We are preparing your file" text="You can leave this page. We will email you a link when it is ready." />
        : file && !make.problem ? (
          <>
            <InlineMessage tone="success" title="Your file is ready" text={`Made on ${longDate(file.madeAt)}. You can download it for ${DAYS_EXPORT_KEPT} days.`} />
            <Button variant="outline" asChild className="w-fit"><a href={PATHS.exportFile(file.id)} download><Download aria-hidden />Download file</a></Button>
          </>
        ) : <Button variant="outline" onClick={start} className="w-fit">{!make.problem && <Download aria-hidden />}{make.problem ? "Try again" : "Download my data"}</Button>}
    </Card>
  );
}
