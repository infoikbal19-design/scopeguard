import { redirect } from "next/navigation";
import { NAME, PATHS } from "@/lib/site";
import { latestExport } from "@/server/accounts";
import { requireAccount } from "@/server/session";

export async function GET(_: Request, { params }: RouteContext<"/account/export/[id]">) {
  const { id } = await params;
  const account = await requireAccount(PATHS.exportFile(id));
  const file = await latestExport(account.id);
  if (file?.id !== id) redirect(PATHS.account); // Too old, or replaced by a newer one
  return new Response(file.content, { headers: { "Content-Type": "application/json; charset=utf-8", "Content-Disposition": `attachment; filename="${NAME.toLowerCase()}-data.json"`, "Cache-Control": "private, no-store" } });
}
