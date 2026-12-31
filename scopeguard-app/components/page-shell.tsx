"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { resetDemo } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { ConfirmDialog } from "./ui/confirm-dialog";
import { EmptyState } from "./ui/empty-state";
import { useIsPhone } from "./use-media";

export const PageTitle = ({ children }: { children: string }) => <title>{`${children} - ScopeGuard`}</title>;

const bannerAction = "focus-ring flex min-h-target-min max-w-1/2 shrink-0 items-center gap-2 rounded-control text-left text-small font-medium text-primary hover:underline [&_svg]:size-4 [&_svg]:shrink-0";

function Banner({ long, short, children }: { long: string; short: string; children: ReactNode }) {
  return (
    <aside aria-label="About this demo" className="flex items-center justify-between gap-3 border-b border-border bg-muted px-4 py-1 md:px-8">
      <p className="text-small text-muted-foreground"><span className="md:hidden">{short}</span><span className="hidden md:inline">{long}</span></p>
      {children}
    </aside>
  );
}

function ResetDemo() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  return (
    <>
      <button type="button" className={bannerAction} onClick={() => setOpen(true)}><RotateCcw aria-hidden />Reset demo</button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Reset the demo?"
        text="Your changes will be removed and the sample projects restored. This cannot be undone."
        confirm="Reset demo"
        cancel="Keep my changes"
        onConfirm={() => { resetDemo(); router.push("/"); }}
      />
    </>
  );
}

const link = "focus-ring flex min-h-target-min min-w-0 items-center gap-1 rounded-control text-small font-medium text-primary hover:underline";
export type Crumb = { label: string; href?: string };

/** Phone: a back link to the parent. Wider: the whole trail. */
function TopBar({ crumbs }: { crumbs: Crumb[] }) {
  const parent = crumbs.findLast((c) => c.href);
  const name = <span className="shrink-0 text-body font-semibold">ScopeGuard</span>;
  return (
    <header className="border-b border-border bg-card px-4 md:px-8">
      <div className="mx-auto flex min-h-topbar max-w-page items-center justify-between gap-6 md:hidden">
        {parent && <nav aria-label="Breadcrumb" className="min-w-0"><Link href={parent.href!} className={link}><ChevronLeft aria-hidden className="size-5 shrink-0" /><span className="truncate">{parent.label}</span></Link></nav>}
        {name}
      </div>
      <div className="mx-auto hidden min-h-topbar max-w-page items-center gap-6 md:flex">
        {name}
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="min-w-0">
            <ol className="flex items-center gap-2">
              {crumbs.map((c, i) => (
                <li key={i} className="flex min-w-0 items-center gap-2">
                  {i > 0 && <ChevronRight aria-hidden className="size-4 shrink-0 text-muted-foreground" />}
                  {c.href ? <Link href={c.href} className={link}><span className="truncate">{c.label}</span></Link> : <span aria-current="page" className="truncate text-small text-muted-foreground">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
      </div>
    </header>
  );
}

/** Stays at the bottom of the window. With large text, or a short window, it
    goes back into the page so that it covers nothing. */
export function FixedBar({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [fits, setFits] = useState(true);
  useEffect(() => {
    const measure = () => setFits((ref.current?.offsetHeight ?? 0) <= innerHeight / 4);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(ref.current!);
    addEventListener("resize", measure);
    return () => { observer.disconnect(); removeEventListener("resize", measure); };
  }, []);
  return (
    <div ref={ref} className={cn("mt-auto flex flex-wrap gap-3 border-t border-border bg-card p-4 *:flex-1", fits && "sticky bottom-0 z-10 shadow-bar")}>
      {children}
    </div>
  );
}

type ShellProps = { children: ReactNode; /** Buttons for the fixed bar. Only shown on a phone. */ bar?: ReactNode };

export function DesignerPage({ children, bar, crumbs = [] }: ShellProps & { crumbs?: Crumb[] }) {
  const phone = useIsPhone();
  return (
    <div className="flex min-h-dvh flex-col">
      <Banner long="This is a demo with sample data. Changes stay in this browser." short="Demo with sample data. Changes stay in this browser."><ResetDemo /></Banner>
      <TopBar crumbs={crumbs} />
      <main className="flex flex-1 flex-col">
        <div className="px-4 pt-6 pb-8 md:px-8 md:py-12"><div className="mx-auto max-w-page">{children}</div></div>
        {phone && bar && <FixedBar>{bar}</FixedBar>}
      </main>
    </div>
  );
}

export function ClientPage({ children, bar, backHref }: ShellProps & { backHref: string }) {
  const phone = useIsPhone();
  return (
    <div className="flex min-h-dvh flex-col">
      <Banner long="Demo only. A real client would not see this bar." short="Demo only. Clients do not see this bar.">
        <Link href={backHref} className={bannerAction}><ChevronLeft aria-hidden />Back to designer view</Link>
      </Banner>
      <main className="flex flex-1 flex-col">
        <div className="px-4 pt-6 pb-8 md:px-8 md:py-12"><div className="mx-auto max-w-approval">{children}</div></div>
        {phone && bar && <FixedBar>{bar}</FixedBar>}
      </main>
    </div>
  );
}

export function PageHeading({ title, text, titleRef, live }: { title: string; text: string; titleRef?: Ref<HTMLHeadingElement>; /** Announces the text when it changes. */ live?: boolean }) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <h1 ref={titleRef} tabIndex={titleRef ? -1 : undefined} className="focus-ring rounded-control text-display font-semibold wrap-break-word">{title}</h1>
      <p role={live ? "status" : undefined} className="text-body text-muted-foreground">{text}</p>
    </div>
  );
}

export function NotFoundPage({ kind }: { kind: "page" | "project" }) {
  const title = kind === "page" ? "Page not found" : "Project not found";
  return (
    <DesignerPage crumbs={[{ label: "Dashboard", href: "/" }, { label: "Not found" }]}>
      <PageTitle>{title}</PageTitle>
      <EmptyState
        as="h1"
        title={title}
        action={<Button asChild><Link href="/">Go to dashboard</Link></Button>}
        text={kind === "page" ? "We could not find this page. Check the address, or go to the dashboard." : "We could not find this project. Go to the dashboard to see all projects."}
      />
    </DesignerPage>
  );
}
