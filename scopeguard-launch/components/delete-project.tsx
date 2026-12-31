"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteProjectAction } from "@/app/actions/work";
import { useAction } from "@/hooks/use-action";
import { addDays } from "@/lib/calculations";
import { withDeleted } from "@/lib/notices";
import { DAYS_TO_RESTORE, PATHS } from "@/lib/site";
import { longDate, plural } from "@/lib/text";
import type { ClientNews, DateText } from "@/lib/types";
import type { ProjectPageData } from "@/server/projects";
import { useRecord } from "./download-record";
import { MarkedList } from "./ui/blocks";
import { Button } from "./ui/button";
import { ConfirmDialog } from "./ui/confirm-dialog";
import { InlineMessage, Problem } from "./ui/inline-message";

const WROTE = { improvement: ["suggested an improvement", "See improvement"], question: ["asked a question", "See question"], answer: ["answered a request", "See answer"] } as const;

export function DeleteProject({ data: { project: p, requests, improvements, clientWrites }, today }: { data: ProjectPageData; today: DateText }) {
  const router = useRouter();
  const remove = useAction(deleteProjectAction);
  const record = useRecord(p, "Nothing was deleted.");
  const [open, setOpen] = useState(false);
  const [news, setNews] = useState<ClientNews | null>(null);
  const waiting = requests.filter((r) => r.status === "pending");
  const recorded = improvements.length > 0 || requests.some((r) => r.status !== "draft");

  async function confirm() {
    const result = await remove.run(p.id, clientWrites);
    if (result?.ok) remove.go(withDeleted(p.id));
    else if (result?.problem === "gone") remove.go(PATHS.dashboard);
    else if (result && "news" in result) { setOpen(false); setNews(result.news); remove.refresh(); }
  }
  const [did, see] = WROTE[news?.kind ?? "improvement"];
  return (
    <section aria-label="Delete project" className="flex flex-col items-start gap-4 border-t border-border pt-6 md:flex-row md:justify-between md:gap-8">
      <div className="flex max-w-reading flex-col gap-1">
        <h2 className="text-heading font-semibold">Delete project</h2>
        <p className="text-body text-muted-foreground">The client portal stops working at once. You can restore the project for {DAYS_TO_RESTORE} days. If the work is finished, close it instead.</p>
      </div>
      <Button variant="outline" className="max-md:w-full" onClick={() => { remove.clear(); setOpen(true); }}><Trash2 aria-hidden />Delete project</Button>
      <ConfirmDialog
        open={open} onOpenChange={setOpen} scene="bye" on="blush" danger crowded={waiting.length > 0 || !!record.problem || !!remove.problem}
        title={`Delete ${p.name}?`} cancel="Keep project" confirm="Delete project" busy={remove.busy && "Deleting…"} onConfirm={confirm}
        text={`You can restore it for ${DAYS_TO_RESTORE} days. After ${longDate(addDays(today, DAYS_TO_RESTORE))} it is gone for good${recorded ? ", with everything your client approved" : ""}.`}
      >
        {waiting.length > 0 && <InlineMessage tone="warning" title={waiting.length === 1 ? `${waiting[0].title} is still waiting` : `${plural(waiting.length, "request")} are still waiting`} text={`If you delete now, ${p.client} can no longer answer. We will tell them by email.`} />}
        {record.problem}
        <Problem problem={remove.problem} messages={{ failed: { title: "We could not delete this project", text: "It is still here, and nothing has changed. Try again." } }} />
        <div className="flex flex-col gap-2">
          <h3 className="text-small font-medium">What happens</h3>
          <MarkedList mark="plain" items={["The client portal stops working", ...(p.state === "closed" ? [] : ["The project no longer counts toward your plan"])]} />
        </div>
        {recorded && <div className="flex flex-col">{record.button("Download record first")}</div>}
      </ConfirmDialog>
      <ConfirmDialog
        open={news !== null} onOpenChange={(on) => { if (!on) setNews(null); }} scene="idea" on="sky" title="Your client just wrote to you"
        text={`${news?.name} ${did} while this was open. Nothing was deleted. Read it first, then decide.`} cancel="Keep project" confirm={see}
        onConfirm={() => { if (news) router.push(news.kind === "improvement" ? PATHS.improvement(p.id, news.id) : PATHS.request(p.id, news.id)); }}
      />
    </section>
  );
}
