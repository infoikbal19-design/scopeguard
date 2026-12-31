import { redirect } from "next/navigation";
import { ClientAnswer } from "@/components/client-answer";
import { previewChange } from "@/lib/calculations";
import { PATHS } from "@/lib/site";
import { requestPage } from "@/server/page-data";

export default async function Page({ params }: PageProps<"/projects/[id]/requests/[rid]/preview">) {
  const { id, rid } = await params;
  const { account, request: r, data: { project: p, current, improvements } } = await requestPage(PATHS.preview(id, rid), id, rid);
  if (r.status !== "draft") redirect(PATHS.request(id, rid));
  const price = { cost: r.cost, extraDays: r.extraDays };
  return (
    <ClientAnswer viewer="preview" back={PATHS.draft(id, rid)} data={{
      token: "", business: account.businessName!, businessEmail: account.email, project: p.name, client: p.client, clientEmail: p.clientEmail, closedAt: null,
      request: {
        id: rid, at: r.savedAt, title: r.title, clientMessage: r.clientMessage, reason: r.reason, status: "pending", price, change: previewChange(current, price, p.currency), answer: null, messages: [],
        suggested: improvements.find((i) => i.id === r.improvementId) ?? null,
      },
    }} />
  );
}
