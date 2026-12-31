import { redirect } from "next/navigation";
import { SignUp } from "@/components/auth/sign-up";
import { config } from "@/server/config";
import { currentAccount, firstPage } from "@/server/session";

export default async function Page({ searchParams }: PageProps<"/signup">) {
  const account = await currentAccount();
  if (account) redirect(firstPage(account));
  return <SignUp google={config.google !== null} stopped={(await searchParams).google === "stopped"} />;
}
