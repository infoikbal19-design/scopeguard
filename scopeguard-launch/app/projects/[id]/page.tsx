import { ProjectPage } from "@/components/project-page";
import { PATHS } from "@/lib/site";
import { projectPage } from "@/server/page-data";
import { todayIn } from "@/server/time";

export default async function Page({ params, searchParams }: PageProps<"/projects/[id]">) {
  const { id } = await params;
  const { request, improvement } = await searchParams;
  const path = typeof request === "string" ? PATHS.request(id, request) : typeof improvement === "string" ? PATHS.improvement(id, improvement) : PATHS.project(id);
  const { data, zone } = await projectPage(path, id);
  return <ProjectPage data={data} today={todayIn(zone)} />;
}
