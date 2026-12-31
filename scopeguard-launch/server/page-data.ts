import "server-only";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { PATHS } from "@/lib/site";
import { loadProject } from "./projects";
import { readerZone, requireAccount } from "./session";

/** What every page of a project starts with. `mustBeActive` is for pages that change something. */
export const projectPage = cache(async (path: string, id: string, mustBeActive = false) => {
  const account = await requireAccount(path);
  const zone = (await readerZone()) ?? account.timeZone;
  const data = await loadProject(account, id, zone);
  if (!data) notFound();
  if (mustBeActive && data.project.state !== "active") redirect(PATHS.project(id));
  return { account, zone, data };
});

/** The send and preview pages show one out-of-scope request that is ready. */
export async function requestPage(path: string, id: string, requestId: string) {
  const page = await projectPage(path, id);
  const request = page.data.requests.find((r) => r.id === requestId);
  if (!request) notFound();
  return { ...page, request };
}
