import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { PATHS } from "@/lib/site";
import { config } from "@/server/config";
import { googleUrl } from "@/server/google";
import { newToken } from "@/server/secrets";

export async function GET(request: NextRequest) {
  if (!config.google) notFound();
  const [state, verifier] = [newToken(), newToken()];
  (await cookies()).set("google", JSON.stringify({ state, verifier, next: request.nextUrl.searchParams.get("next") }), { httpOnly: true, sameSite: "lax", secure: config.appUrl.startsWith("https"), path: PATHS.google, maxAge: 600 });
  redirect(googleUrl(state, verifier));
}
