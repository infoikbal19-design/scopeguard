import { redirect } from "next/navigation";
import { ProjectForm } from "@/components/project-form";
import { withNotice } from "@/lib/notices";
import { PATHS } from "@/lib/site";
import { EMPTY_PROJECT } from "@/lib/validation";
import { listProjects } from "@/server/projects";
import { requireAccount } from "@/server/session";

export default async function Page() {
  const account = await requireAccount(PATHS.newProject);
  const { plan } = await listProjects(account, account.timeZone);
  if (!plan.canCreate) redirect(withNotice(PATHS.dashboard, "limit"));
  return <ProjectForm initial={{ ...EMPTY_PROJECT, hourlyRate: String(account.hourlyRate ?? "") }} currency={account.currency} />;
}
