import { NewPassword } from "@/components/auth/reset";
import { findLink } from "@/server/accounts";

export default async function Page({ params }: PageProps<"/reset/[token]">) {
  const { token } = await params;
  return <NewPassword token={token} email={(await findLink(token, "reset"))?.email ?? null} />;
}
