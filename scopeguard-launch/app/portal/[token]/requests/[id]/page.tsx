import { ClientAnswer } from "@/components/client-answer";
import { portalGate } from "@/components/portal-gate";
import { loadPortalRequest } from "@/server/portal";

export default async function Page({ params }: PageProps<"/portal/[token]/requests/[id]">) {
  const { token, id } = await params;
  return portalGate((zone) => loadPortalRequest(token, id, zone), (data, back) => <ClientAnswer data={data} viewer={back ? "designer" : "client"} back={back} />);
}
