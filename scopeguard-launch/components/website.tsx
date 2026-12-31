import Link from "next/link";
import { previewChange } from "@/lib/calculations";
import type { PaidOffer } from "@/lib/plans";
import { NAME, PATHS } from "@/lib/site";
import { ClientCard } from "./client-card";
import { cn } from "@/lib/utils";
import { LogoMark, Portrait, Scene, type SceneName } from "./art";
import { TopBar } from "./page-shell";
import { PlanCards } from "./plan-cards";
import { MarkedList } from "./ui/blocks";
import { Button, Buttons } from "./ui/button";
import { TextLink } from "./ui/text-link";

const price = { cost: 800, extraDays: 7 };
const EXAMPLE = {
  title: "Online ordering page", clientMessage: "Could customers order and pay for their cakes on the new site?", reason: "Online ordering was not part of the original agreement.",
  offer: { state: "waiting" as const, price, change: previewChange({ budget: 3480, deadline: "2027-02-02" }, price, "USD") },
};
const STEPS: { title: string; text: string; scene: SceneName; top: string }[] = [
  { title: "Save the agreement", text: "Write down what is included, what is not, the budget and the deadline.", scene: "done", top: "bg-sky" },
  { title: "Compare and price", text: "Paste the client’s message next to the agreement. Add hours, cost and extra days.", scene: "add", top: "bg-blush" },
  { title: "Get a clear answer", text: "The client sees the old and new budget and deadline, then approves, declines or asks a question.", scene: "yes", top: "bg-butter" },
];
const FAIR = ["Clients need no account, and never see your hourly rate or hours.", "Every answer keeps the name, the date and the figures your client saw.", "You and your client both get a copy of the answer by email."];

/** A wide part of the page. `className` colours it from edge to edge. */
const Part = ({ id, title, className, children }: { id: string; title: string; className?: string; children: React.ReactNode }) => (
  <section id={id} aria-label={title} className={cn("px-4 py-14 md:px-8 md:py-26", className)}><div className="mx-auto flex max-w-page flex-col gap-7 md:gap-12">{children}</div></section>
);
const Title = ({ children }: { children: string }) => <h2 className="text-page-phone font-semibold md:text-page">{children}</h2>;

export function Website({ loggedIn, offer }: { loggedIn: boolean; offer: PaidOffer }) {
  const start = <Button asChild><Link href={loggedIn ? PATHS.dashboard : PATHS.signup}>{loggedIn ? "Go to dashboard" : "Sign up free"}</Link></Button>;
  const button = (text: string, href: string) => <Button variant="outline" asChild><Link href={href}>{text}</Link></Button>;
  const wide = "max-md:hidden";
  return (
    <div className="flex min-h-dvh flex-col">
      <TopBar home={PATHS.home}>
        <nav aria-label="Website" className="ml-auto flex items-center gap-4 md:gap-6">
          {!loggedIn && <><TextLink href="#how" plain className={wide}>How it works</TextLink><TextLink href="#prices" plain className={wide}>Prices</TextLink><TextLink href={PATHS.login} plain>Log in</TextLink></>}
          <Button asChild className="max-md:min-h-target-min max-md:px-3.5"><Link href={loggedIn ? PATHS.dashboard : PATHS.signup}>{loggedIn ? "Go to dashboard" : "Sign up"}</Link></Button>
        </nav>
      </TopBar>
      <main className="flex-1">
        <div className="bg-brand px-4 pt-8 md:px-8 md:pt-12">
          <div className="mx-auto grid max-w-page gap-7 lg:grid-cols-2 lg:gap-x-14">
            <div className="on-brand flex flex-col gap-7 lg:pt-12">
              <div className="flex flex-col gap-4">
                <h1 className="text-page-phone font-semibold md:text-hero">Price extra client requests, and get an answer before you start.</h1>
                <p className="text-body text-muted-foreground">When a client asks for something new, {NAME} shows what was agreed, what the extra work costs and when it will be ready. Your client approves or declines from a private link.</p>
              </div>
              <Buttons>{start}{button("How it works", "#how")}</Buttons>
              {!loggedIn && <p className="text-small text-muted-foreground">The free plan has one active project. No card needed.</p>}
            </div>
            <figure className="flex min-w-0 flex-col gap-4 lg:row-span-2 lg:pb-18">
              <ClientCard {...EXAMPLE} />
              <figcaption className="text-small text-brand-soft">An example of what your client sees, with made-up names and figures.</figcaption>
            </figure>
            <Scene name="team" on="brand" className="h-30 self-end justify-self-center md:h-48 lg:justify-self-start" />
          </div>
        </div>
        <Part id="how" title="How it works">
          <Title>How it works</Title>
          <ol className="grid gap-5 md:grid-cols-3 md:gap-6">
            {STEPS.map(({ title, text, scene, top }, i) => (
              <li key={title} className="flex flex-col overflow-hidden rounded-dialog border border-border bg-card shadow-card">
                <div className={cn("flex justify-center pt-8", top)}><Scene name={scene} on={top === "bg-blush" ? "blush" : "light"} /></div>
                <div className="flex flex-col gap-2 p-6">
                  <div className="flex items-center gap-3"><span className="flex size-8 shrink-0 items-center justify-center rounded-tile bg-brand text-small font-semibold text-white">{i + 1}</span><h3 className="text-heading font-semibold">{title}</h3></div>
                  <p className="text-body">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Part>
        <Part id="fair" title="Fair to both sides" className="bg-blush">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:gap-24">
            <div className="flex shrink-0 gap-3 max-lg:order-1 md:gap-5"><Portrait of="designer" className="size-28 lg:size-50" /><Portrait of="client" className="size-28 rounded-full ring-4 ring-white lg:size-50" /></div>
            <div className="flex min-w-0 flex-1 flex-col gap-7"><Title>Fair to both sides</Title><MarkedList mark="yes" items={FAIR} className="gap-5" /></div>
          </div>
        </Part>
        <Part id="prices" title="Prices">
          <Title>Prices</Title>
          <PlanCards as="h3" offer={offer} slots={loggedIn ? { paid: { action: button("See plans", PATHS.plans) } } : { free: { action: start }, paid: { action: button("Sign up", PATHS.signup), note: "Sign up free first, then upgrade in Plans." } }} />
        </Part>
      </main>
      <footer className="on-brand bg-brand px-4 py-8 md:px-8">
        <div className="mx-auto flex max-w-page flex-col justify-between gap-3 text-small text-muted-foreground md:flex-row md:items-center">
          <p className="flex items-center gap-4"><LogoMark />© {new Date().getFullYear()} {NAME}</p>
          <nav aria-label="Legal and help" className="flex gap-6">{([["Terms", PATHS.terms], ["Privacy", PATHS.privacy], ["Help", PATHS.help]] as const).map(([name, href]) => <TextLink key={href} href={href} plain>{name}</TextLink>)}</nav>
        </div>
      </footer>
    </div>
  );
}
