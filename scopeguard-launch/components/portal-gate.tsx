import type { ReactNode } from "react";
import { PATHS } from "@/lib/site";
import { countTry, isBlocked } from "@/server/attempts";
import { currentAccount, readerZone, visitor } from "@/server/session";
import { MessagePage } from "./page-shell";
import { DeadLink } from "./portal-parts";

type Found<T> = { data: T; ownerId: string; projectId: string } | null;

/** The way into every client page. Wrong links are counted, so that nobody can guess one, and they all look the same.
    `back` is set when the reader is the designer. */
export async function portalGate<T>(load: (zone?: string) => Promise<Found<T>>, show: (data: T, back?: string) => ReactNode) {
  const { ip } = await visitor();
  if (await isBlocked("clientLink", ip)) return <MessagePage title="Too many tries" text="Wait 10 minutes, then open the link again." scene="wait" on="blush" />;
  const page = await load(await readerZone());
  if (!page) {
    await countTry("clientLink", ip);
    return <DeadLink />;
  }
  return show(page.data, (await currentAccount())?.id === page.ownerId ? PATHS.project(page.projectId) : undefined);
}
