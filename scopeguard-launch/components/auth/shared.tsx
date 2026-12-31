import type { ReactNode } from "react";
import { LIMITS, PATHS } from "@/lib/site";
import { Button } from "../ui/button";
import type { Problems } from "../ui/inline-message";
import { TextLink } from "../ui/text-link";

export const PASSWORD_HELP = `At least ${LIMITS.password} characters.`;
/** Carries a typed address from Log in to Reset password, and so on. It is never put in the web address. */
export const typed = { email: "" };

export const GOOGLE_STOPPED = { title: "Google sign-in was not finished", text: "Try again, or use an email and password." };
export const TOO_MANY = { tone: "warning", title: "Too many tries", text: "Wait 15 minutes, then try again." } as const;
export const NOT_SENT = { title: "We could not send the email", text: "Try again in a few minutes, or change the address." };
export const sendingProblems: Problems<"tooMany" | "tooSoon" | "notSent"> = {
  tooMany: TOO_MANY, notSent: NOT_SENT, failed: NOT_SENT,
  tooSoon: { tone: "warning", title: "A link is already on its way", text: "You can ask for another link in 1 minute." },
};

/** Hidden when Google is not set up. */
export function GoogleButton({ show, next }: { show: boolean; next?: string | null }) {
  if (!show) return null;
  return (
    <>
      <Button asChild variant="outline"><a href={PATHS.google + (next ? `?next=${encodeURIComponent(next)}` : "")}>Continue with Google</a></Button>
      <div className="flex items-center gap-3 text-small text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">or</div>
    </>
  );
}
export const Foot = ({ text, href, children }: { text: string; href: string; children: ReactNode }) => <>{text} <TextLink href={href}>{children}</TextLink></>;
