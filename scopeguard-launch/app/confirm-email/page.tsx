import { redirect } from "next/navigation";
import { ConfirmEmail } from "@/components/auth/confirm-email";
import { PATHS } from "@/lib/site";
import { currentAccount, firstPage } from "@/server/session";

export default async function Page() {
  const account = await currentAccount();
  if (!account) redirect(PATHS.login);
  if (account.emailConfirmedAt) redirect(firstPage(account));
  return <ConfirmEmail email={account.email} />;
}
