import { redirect } from "next/navigation";
import { RequestForm } from "@/components/request-form";
import { PATHS } from "@/lib/site";
import { EMPTY_REQUEST } from "@/lib/validation";
import { projectPage } from "@/server/page-data";
import { requestForm } from "@/server/requests";
import { todayIn } from "@/server/time";

export default async function Page({ params, searchParams }: PageProps<"/projects/[id]/requests/new">) {
  const { id } = await params;
  const { draft, copy, improvement: ideaId } = await searchParams;
  const path = typeof draft === "string" ? PATHS.draft(id, draft) : typeof ideaId === "string" ? PATHS.reviewImprovement(id, ideaId) : PATHS.newRequest(id);
  const { data: { project, current, requests, improvements }, zone } = await projectPage(path, id, true);
  const today = todayIn(zone);
  const from = requests.find((r) => r.id === (draft ?? copy));
  // Sent in another window, or deleted
  if (draft && from?.status !== "draft") redirect(PATHS.project(id));
  const idea = improvements.find((i) => (from ? i.id === from.improvementId && !copy : i.id === ideaId)) ?? null;
  // One request for each improvement
  const answer = !from && requests.find((r) => r.id === idea?.requestId);
  if (answer) redirect(answer.status === "draft" ? PATHS.draft(id, answer.id) : PATHS.improvement(id, idea!.id));
  const form = from && (await requestForm(from.id));
  const copied = !draft && (from?.status === "declined" || from?.status === "withdrawn") ? from.status : null;
  return (
    <RequestForm
      key={copied ?? "new"} project={project} current={current} today={today} copiedFrom={copied} improvement={idea}
      initial={form && (draft || copied) ? { ...form, receivedOn: form.receivedOn || today } : { ...EMPTY_REQUEST, receivedOn: idea ? idea.at.slice(0, 10) : today, clientMessage: idea?.text ?? "" }}
      draft={draft && from ? { id: from.id, savedAt: from.savedAt } : null}
    />
  );
}
