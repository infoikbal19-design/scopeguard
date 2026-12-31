import { portalGate } from "@/components/portal-gate";
import { PortalPage } from "@/components/portal-page";
import { loadPortal } from "@/server/portal";

export default async function Page({ params }: PageProps<"/portal/[token]">) {
  const { token } = await params;
  return portalGate((zone) => loadPortal(token, zone), (data, back) => <PortalPage data={data} back={back} />);
}
