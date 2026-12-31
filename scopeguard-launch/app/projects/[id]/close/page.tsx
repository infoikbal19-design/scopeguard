import { redirect } from "next/navigation";
import { CloseProject } from "@/components/close-project";
import { PATHS } from "@/lib/site";
import { projectPage } from "@/server/page-data";

export default async function Page({ params }: PageProps<"/projects/[id]/close">) {
  const { id } = await params;
  const { data } = await projectPage(PATHS.closeProject(id), id);
  if (data.project.state === "readonly") redirect(PATHS.project(id));
  return <CloseProject data={data} />;
}
