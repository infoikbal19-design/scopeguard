import { NotFound } from "@/components/not-found";
import { currentAccount } from "@/server/session";

export default async function Page() {
  const loggedOut = !(await currentAccount());
  return <NotFound title="Page not found" loggedOut={loggedOut} text={`We could not find this page. Check the address, or go to the ${loggedOut ? "website" : "dashboard"}.`} />;
}
