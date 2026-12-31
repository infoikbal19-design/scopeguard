import { AccountPage } from "@/components/account-page";
import { PATHS } from "@/lib/site";
import { latestExport } from "@/server/accounts";
import { listProjects } from "@/server/projects";
import { readerZone, requireAccount } from "@/server/session";
import { toLocal } from "@/server/time";

export default async function Page() {
  const account = await requireAccount(PATHS.account);
  const zone = (await readerZone()) ?? account.timeZone;
  const [{ plan }, file] = await Promise.all([listProjects(account, zone), latestExport(account.id)]);
  return (
    <AccountPage
      email={account.email} newEmail={account.newEmail} hasPassword={account.passwordHash !== null}
      business={{ businessName: account.businessName!, currency: account.currency, hourlyRate: String(account.hourlyRate) }}
      answers={account.emailAnswers} noAnswer={account.emailNoAnswer}
      planText={`${account.plan === "free" ? "Free" : "Paid"}. ${plan.limit ? `${plan.used} of ${plan.limit}` : plan.used} active projects.`}
      file={file && { id: file.id, madeAt: toLocal(file.createdAt, zone) }}
    />
  );
}
