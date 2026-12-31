import { redirect } from "next/navigation";
import { SendRequest } from "@/components/send-request";
import { PATHS } from "@/lib/site";
import { validateRequest } from "@/lib/validation";
import { requestPage } from "@/server/page-data";
import { requestForm } from "@/server/requests";
import { todayIn } from "@/server/time";

export default async function Page({ params }: PageProps<"/projects/[id]/requests/[rid]/send">) {
  const { id, rid } = await params;
  const { account, zone, request, data } = await requestPage(PATHS.send(id, rid), id, rid);
  if (request.status === "draft") {
    if (data.project.state !== "active") redirect(PATHS.project(id));
    const ready = request.scope === "out" && !Object.keys(validateRequest(todayIn(zone))(await requestForm(rid))).length;
    if (!ready) redirect(PATHS.draft(id, rid));
  } else if (request.status !== "pending") redirect(PATHS.request(id, rid));
  return <SendRequest project={data.project} request={request} current={data.current} replyTo={account.email} />;
}
