import { PageTitle } from "@/components/page-shell";
import { Website } from "@/components/website";
import { offer } from "@/server/config";
import { currentAccount } from "@/server/session";

export default async function Page() {
  return <><PageTitle>Price extra client requests</PageTitle><Website loggedIn={(await currentAccount()) !== null} offer={offer} /></>;
}
