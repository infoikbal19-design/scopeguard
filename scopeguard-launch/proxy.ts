import { NextResponse, type NextRequest } from "next/server";
import { PATHS } from "@/lib/site";

/** Sends people without a session straight to Log in, before any page starts to load. The pages check again on the server. */
export function proxy(request: NextRequest) {
  if (request.cookies.has("session") || request.cookies.has("closed-account")) return NextResponse.next();
  const login = new URL(PATHS.login, request.url);
  login.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.redirect(login);
}
export const config = { matcher: ["/dashboard/:path*", "/projects/:path*", "/plans/:path*", "/account/:path*", "/welcome", "/confirm-email"] };
