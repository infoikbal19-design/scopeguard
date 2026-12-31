import { ChooseActive } from "@/components/choose-active";
import { Dashboard, projectNews } from "@/components/dashboard";
import { PATHS } from "@/lib/site";
import { listProjects } from "@/server/projects";
import { readerZone, requireAccount } from "@/server/session";
import { localOrNull } from "@/server/time";

export default async function Page({ searchParams }: PageProps<"/dashboard">) {
  const { tab: asked, done } = await searchParams;
  const account = await requireAccount(PATHS.dashboard);
  const zone = (await readerZone()) ?? account.timeZone;
  const list = await listProjects(account, zone);
  if (list.plan.mustChoose) {
    return <ChooseActive projects={list.open.map((p) => ({ id: p.id, name: p.name, client: p.client, text: projectNews({ ...p, state: "active" }).text }))} />;
  }
  // The Deleted tab is there only while something can be restored.
  const tab = asked === "closed" ? "closed" : asked === "deleted" && list.deleted.length ? "deleted" : "open";
  return <Dashboard list={list} tab={tab} free={account.plan === "free"} payBy={localOrNull(account.payBy, zone)} limitReached={done === "limit"} />;
}
