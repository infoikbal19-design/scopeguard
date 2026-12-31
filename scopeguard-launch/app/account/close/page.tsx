import { cookies } from "next/headers";
import { AccountClosed, CloseAccount } from "@/components/close-account";
import { PATHS } from "@/lib/site";
import { latestExport } from "@/server/accounts";
import { waitingRequests } from "@/server/requests";
import { CLOSED_COOKIE, currentAccount, readerZone, requireAccount } from "@/server/session";
import { toLocal } from "@/server/time";

export default async function Page() {
  // The account is gone, so a short-lived cookie remembers where the last email went.
  const closed = (await cookies()).get(CLOSED_COOKIE)?.value;
  if (closed && !(await currentAccount())) return <AccountClosed email={closed} />;
  const account = await requireAccount(PATHS.closeAccount);
  const [file, waiting] = await Promise.all([latestExport(account.id), waitingRequests(account)]);
  return <CloseAccount email={account.email} waiting={waiting} file={file && { id: file.id, madeAt: toLocal(file.createdAt, (await readerZone()) ?? account.timeZone) }} />;
}
