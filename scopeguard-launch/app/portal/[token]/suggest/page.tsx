import { redirect } from "next/navigation";
import { portalGate } from "@/components/portal-gate";
import { SuggestForm } from "@/components/suggest-form";
import { PATHS } from "@/lib/site";
import { loadPortalFrame } from "@/server/portal";

export default async function Page({ params }: PageProps<"/portal/[token]/suggest">) {
  const { token } = await params;
  return portalGate((zone) => loadPortalFrame(token, zone), (data, back) => {
    // The portal says why: the project is closed, or the reader is the designer.
    if (data.closedAt || back) redirect(PATHS.portal(token));
    return <SuggestForm data={data} />;
  });
}
