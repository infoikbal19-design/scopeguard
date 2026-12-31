import { PATHS } from "@/lib/site";
import { projectPage } from "@/server/page-data";
import { makeRecord } from "@/server/record";
import { todayIn } from "@/server/time";

export async function GET(_: Request, { params }: RouteContext<"/projects/[id]/record">) {
  const { id } = await params;
  const { account, zone, data } = await projectPage(PATHS.record(id), id);
  const file = await makeRecord(data, account.businessName!, todayIn(zone));
  return new Response(new Uint8Array(file), { headers: { "Content-Type": "application/pdf", "Cache-Control": "private, no-store" } });
}
