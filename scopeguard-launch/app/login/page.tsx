import { redirect } from "next/navigation";
import { LogIn } from "@/components/auth/log-in";
import { config } from "@/server/config";
import { currentAccount, firstPage } from "@/server/session";

export default async function Page({ searchParams }: PageProps<"/login">) {
  const { next: asked, expired, google } = await searchParams;
  const next = typeof asked === "string" ? asked : null;
  const account = await currentAccount();
  if (account) redirect(firstPage(account, next));
  return <LogIn google={config.google !== null} stopped={google === "stopped"} next={next} expired={expired === "1"} />;
}
