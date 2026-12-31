import { ConfirmEmail } from "@/components/auth/confirm-email";
import { LinkTooOld, OpenLink } from "@/components/auth/open-link";
import { findLink } from "@/server/accounts";
import { currentAccount } from "@/server/session";

export default async function Page({ params }: PageProps<"/confirm/[token]">) {
  const { token } = await params;
  if (await findLink(token, "confirm", "change")) return <OpenLink token={token} />;
  const account = await currentAccount();
  return account && !account.emailConfirmedAt ? <ConfirmEmail email={account.email} oldLink /> : <LinkTooOld />;
}
