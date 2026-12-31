import Link from "next/link";
import { PATHS } from "@/lib/site";
import { AppMessagePage, LoggedOutBar, MessagePage } from "./page-shell";
import { Button } from "./ui/button";

export function NotFound({ title, text, loggedOut = false }: { title: string; text: string; loggedOut?: boolean }) {
  const page = { title, text, scene: "lost", on: "sky" } as const;
  return loggedOut
    ? <MessagePage bar={<LoggedOutBar />} {...page}><Button asChild><Link href={PATHS.home}>Go to the website</Link></Button></MessagePage>
    : <AppMessagePage crumb="Not found" {...page}><Button asChild><Link href={PATHS.dashboard}>Go to dashboard</Link></Button></AppMessagePage>;
}
