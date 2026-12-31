import { PlansPage } from "@/components/plans-page";
import { PATHS } from "@/lib/site";
import { offer, offerIsReady } from "@/server/config";
import { listProjects } from "@/server/projects";
import { readerZone, requireAccount } from "@/server/session";
import { localOrNull } from "@/server/time";

export default async function Page() {
  const account = await requireAccount(PATHS.plans);
  const zone = (await readerZone()) ?? account.timeZone;
  const { open } = await listProjects(account, zone);
  const active = open.find((p) => p.state === "active");
  const when = (key: "renewsAt" | "endsAt" | "payBy" | "payRetryAt" | "endedAt") => localOrNull(account[key], zone);
  return (
    <PlansPage
      offer={offer} canBuy={offerIsReady} email={account.email} active={active ? { id: active.id, name: active.name } : null} othersReadOnly={open.some((p) => p.state === "readonly")}
      billing={{ plan: account.plan, card: account.card, renewsAt: when("renewsAt"), endsAt: when("endsAt"), payBy: when("payBy"), payRetryAt: when("payRetryAt"), endedAt: when("endedAt") }}
    />
  );
}
