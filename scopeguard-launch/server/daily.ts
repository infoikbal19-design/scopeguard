import "server-only";
import { clearOld } from "./accounts";
import { endOverduePlans } from "./billing";
import { remindDesigners } from "./requests";

/** Everything that must happen once a day. One failure does not stop the others. */
export async function runDaily() {
  const results = await Promise.allSettled([remindDesigners(), endOverduePlans(), clearOld()]);
  const failed = results.filter((r) => r.status === "rejected");
  for (const { reason } of failed) console.error("Daily work failed", { error: String(reason) });
  return failed.length === 0;
}
