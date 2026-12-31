import { ChevronLeft, Mail } from "lucide-react";
import { NAME, PATHS } from "@/lib/site";
import type { PortalFrame } from "@/server/portal";
import { MessagePage } from "./page-shell";
import { Card, Late, Skeleton } from "./ui/blocks";
import type { Message } from "./ui/inline-message";
import { TextLink } from "./ui/text-link";

/* What the client's three pages share: the portal, a request, and "Suggest an improvement". */

export const DEAD_LINK = "This link does not work";
export const DeadLink = ({ text = "Check that you copied the whole link, or ask the person who sent it for a new one." }: { text?: string }) => <MessagePage title={DEAD_LINK} text={text} scene="lost" on="blush" />;

export const portalFoot = (business: string) => `Shared by ${business} with ${NAME}. You do not need an account. Anyone with this link can read this page and answer, so share it with care.`;
export const BackToPortal = ({ token }: { token: string }) => <TextLink href={PATHS.portal(token)} plain><ChevronLeft aria-hidden />Back to project</TextLink>;
export const MailLink = ({ to }: { to: PortalFrame }) => <TextLink href={`mailto:${to.businessEmail}`} plain><Mail aria-hidden />Email {to.business}</TextLink>;

/** The designer sees what the client sees, but cannot answer for them. */
export const viewingAs = (business: string, text: string, back: string): Message => ({ tone: "info", title: `You are viewing this as ${business}`, text, children: <TextLink href={back}>Go to project</TextLink> });

export const CardLoading = ({ label }: { label: string }) => <Late label={label}><Card><Skeleton className="h-6 w-52" /><Skeleton className="h-5" /><Skeleton className="h-5" /><Skeleton className="h-10 w-40" /><Skeleton className="h-10 w-40" /></Card></Late>;
