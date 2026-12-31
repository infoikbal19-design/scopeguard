import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { PATHS } from "@/lib/site";
import { googleAccount } from "@/server/accounts";
import { config } from "@/server/config";
import { googlePerson } from "@/server/google";
import { sameText } from "@/server/secrets";
import { firstPage, logInAs, visitor } from "@/server/session";

export async function GET({ nextUrl }: NextRequest) {
  let to = `${PATHS.login}?google=stopped`;
  try {
    const saved = JSON.parse((await cookies()).get("google")?.value ?? "null") as { state: string; verifier: string; next: string | null } | null;
    const code = nextUrl.searchParams.get("code");
    if (config.google && saved && code && sameText(saved.state, nextUrl.searchParams.get("state") ?? "")) {
      const account = await googleAccount({ ...(await googlePerson(code, saved.verifier)), timeZone: (await visitor()).timeZone });
      await logInAs(account.id);
      to = firstPage(account, saved.next);
    }
  } catch (error) { console.error("Google sign-in failed", { error: String(error) }); }
  redirect(to);
}
