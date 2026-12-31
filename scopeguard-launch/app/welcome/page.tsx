import { redirect } from "next/navigation";
import { Welcome } from "@/components/business-form";
import { PATHS } from "@/lib/site";
import { currentAccount, firstPage } from "@/server/session";

export default async function Page() {
  const account = await currentAccount();
  if (!account) redirect(PATHS.login);
  if (!account.emailConfirmedAt || account.businessName) redirect(firstPage(account));
  return <Welcome currency={account.currency} />;
}
