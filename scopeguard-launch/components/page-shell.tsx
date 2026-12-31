import Link from "next/link";
import type { ReactNode, Ref } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { NAME, PATHS } from "@/lib/site";
import { cn } from "@/lib/utils";
import { LogoMark, Portrait, Scene, type SceneName } from "./art";
import { TextLink } from "./ui/text-link";

export const PageTitle = ({ children }: { children: string }) => <title>{`${children} - ${NAME}`}</title>;

export type Crumb = { label: string; href?: string };
export const HOME: Crumb = { label: "Dashboard", href: PATHS.dashboard };

const WIDTHS = { page: "max-w-page", client: "max-w-client", narrow: "max-w-narrow" };
type Width = keyof typeof WIDTHS;

const Frame = ({ children }: { children: ReactNode }) => <div className="flex min-h-dvh flex-col has-[[data-bar]]:max-md:pb-bar">{children}</div>;

/** `short` leaves only the mark on a phone, where a back link needs the room. */
export const Logo = ({ href, short, className }: { href: string; short?: boolean; className?: string }) => (
  <Link href={href} className={cn("focus-ring flex min-h-target-min w-fit shrink-0 items-center gap-2.5 rounded-piece text-heading font-semibold tracking-tight text-white", className)}>
    <LogoMark /><span className={short ? "max-md:sr-only" : undefined}>{NAME}</span>
  </Link>
);

/** Phone: a back link to the page above. Wider: the whole trail. */
function Crumbs({ crumbs }: { crumbs: Crumb[] }) {
  const parent = crumbs.findLast((c) => c.href);
  return (
    <nav aria-label="Breadcrumb" className="mr-auto min-w-0">
      {parent && <TextLink href={parent.href!} className="max-w-full md:hidden" plain><ChevronLeft aria-hidden /><span className="truncate">{parent.label}</span></TextLink>}
      <ol className="flex items-center gap-2 max-md:hidden">
        {crumbs.map((c, i) => (
          <li key={i} className="flex min-w-0 items-center gap-2">
            {i > 0 && <ChevronRight aria-hidden className="size-4 shrink-0 text-muted-foreground" />}
            {c.href ? <TextLink href={c.href} className="min-w-0" plain><span className="truncate">{c.label}</span></TextLink> : <span aria-current="page" className="truncate text-small text-muted-foreground">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function TopBar({ crumbs = [], home = PATHS.dashboard, children }: { crumbs?: Crumb[]; home?: string; children?: ReactNode }) {
  const trail = crumbs.length > 0;
  return (
    <header className="on-brand border-b border-border bg-brand px-4 md:px-8">
      <div className="mx-auto flex min-h-topbar max-w-page items-center justify-between gap-7 md:min-h-topbar-wide">
        <Logo href={home} short={trail} className={trail ? "max-md:order-2" : undefined} />
        {trail && <Crumbs crumbs={crumbs} />}
        {children}
      </div>
    </header>
  );
}
const AppBar = ({ crumbs = [] }: { crumbs?: Crumb[] }) => (
  <TopBar crumbs={crumbs}><TextLink href={PATHS.account} plain className={cn("gap-2", crumbs.length > 0 && "max-md:hidden")}><Portrait of="designer" className="size-8" />Account</TextLink></TopBar>
);

type BandProps = {
  title: string;
  /** In place of the title on the page, while it loads. */
  heading?: ReactNode;
  text?: ReactNode;
  /** Pass it to move focus to the title. */
  titleRef?: Ref<HTMLHeadingElement>;
  /** A letter or a portrait before the title. */
  avatar?: ReactNode;
  /** The page's main buttons. On a phone an ActionBar puts them at the bottom of the window. */
  actions?: ReactNode;
  /** Who stands on the lower edge. */
  scene?: SceneName;
  /** A way back, above the title. */
  back?: ReactNode;
  /** More of the header, such as the project's figures. */
  band?: ReactNode;
};

/** The coloured top of a page: dark for the designer, and pink for the client. */
export function Band({ tone, width = "page", title, heading, text, titleRef, avatar, actions, scene, back, band }: BandProps & { tone: "brand" | "blush"; width?: Width }) {
  const dark = tone === "brand";
  return (
    <div className={cn("px-4 pt-6 md:px-8 md:pt-11", dark ? "bg-brand" : "bg-blush")}>
      <div className={cn("mx-auto flex flex-col", WIDTHS[width])}>
        {back && <div className="-mt-3 pb-2">{back}</div>}
        <div className="flex flex-col gap-1 md:flex-row md:items-end md:justify-between md:gap-8">
          <div className={cn("flex min-w-0 flex-1 flex-wrap items-start justify-between gap-x-8 gap-y-4", band ? "pb-7 md:pb-9" : scene ? "md:pb-10" : "pb-7 md:pb-10")}>
            <div className={cn("flex min-w-0 flex-1 items-start gap-3.5 md:gap-5", dark && "on-brand")}>
              {avatar}
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <h1 ref={titleRef} tabIndex={titleRef ? -1 : undefined} className="focus-ring rounded-piece text-page-phone font-semibold wrap-break-word md:text-page">{heading ? <><span className="sr-only">{title}</span>{heading}</> : title}</h1>
                {text && <p className={cn("text-body wrap-break-word", dark && "text-muted-foreground")}>{text}</p>}
              </div>
            </div>
            {actions && <div className={cn("contents", dark && "md:on-brand")}>{actions}</div>}
          </div>
          {scene && <Scene name={scene} on={tone} className="h-20 max-md:self-end md:h-30" />}
        </div>
        {band && <div className={cn("pb-7 md:pb-10", dark && "on-brand")}>{band}</div>}
      </div>
    </div>
  );
}

/** `top` is the coloured band. It belongs to the main part, so "skip to content" does not skip the title. */
export function Main({ top, children, width = "page" }: { top?: ReactNode; children: ReactNode; width?: Width }) {
  return (
    <main className="flex-1">
      {top}
      <div className="px-4 pt-6 pb-8 md:px-8 md:pt-10 md:pb-14"><div className={cn("mx-auto flex flex-col gap-6 md:gap-8", WIDTHS[width])}>{children}</div></div>
    </main>
  );
}

/** Every page behind the login. */
export function AppPage({ crumbs, width, children, ...band }: BandProps & { crumbs?: Crumb[]; width?: Width; children: ReactNode }) {
  return <Frame><PageTitle>{band.title}</PageTitle><AppBar crumbs={crumbs} /><Main width={width} top={<Band tone="brand" width={width} {...band} />}>{children}</Main></Frame>;
}

/** A page that anybody can open, such as Help. */
export const PublicPage = ({ home, children, ...band }: BandProps & { home?: string; children: ReactNode }) => (
  <Frame><PageTitle>{band.title}</PageTitle><TopBar home={home} /><Main width="narrow" top={<Band tone="brand" width="narrow" {...band} />}>{children}</Main></Frame>
);

/** The client's pages. No menu and no account. `bar` is only in the preview. */
export function ClientPage({ width = "client", bar, foot, children, ...band }: BandProps & { width?: Width; bar?: ReactNode; foot?: string; children: ReactNode }) {
  return (
    <Frame>
      <PageTitle>{band.title}</PageTitle>
      {bar}
      <Main width={width} top={<Band tone="blush" width={width} {...band} />}>
        {children}
        {foot && <footer className="border-t border-border pt-3 text-small text-muted-foreground">{foot}</footer>}
      </Main>
    </Frame>
  );
}

/** A page that is only a message, such as "Page not found". `bar` is empty for clients. */
export function MessagePage({ title, text, scene, on, bar, children }: { title: string; text: string; scene: SceneName; on: "sky" | "butter" | "blush"; bar?: ReactNode; children?: ReactNode }) {
  return (
    <Frame>
      <PageTitle>{title}</PageTitle>
      {bar}
      <Main width="narrow">
        <div className="flex flex-col items-start gap-6 pt-4 md:pt-8">
          <div className={cn("flex w-full justify-center rounded-dialog pt-7 md:pt-10", { sky: "bg-sky", butter: "bg-butter", blush: "bg-blush" }[on])}><Scene name={scene} on={on === "blush" ? "blush" : "light"} /></div>
          <div className="flex flex-col gap-2">
            <h1 className="text-page-phone font-semibold wrap-break-word">{title}</h1>
            <p className="text-body text-muted-foreground">{text}</p>
          </div>
          {children && <div className="flex w-full flex-col gap-3 md:flex-row md:flex-wrap">{children}</div>}
        </div>
      </Main>
    </Frame>
  );
}
export const AppMessagePage = ({ crumb, ...page }: Omit<Parameters<typeof MessagePage>[0], "bar"> & { crumb: string }) => <MessagePage bar={<AppBar crumbs={[HOME, { label: crumb }]} />} {...page} />;
export const LoggedOutBar = () => <TopBar home={PATHS.home}><TextLink href={PATHS.login} plain>Log in</TextLink></TopBar>;

/** Sign up, log in and the other one-form pages. */
export function AuthPage({ title, text, scene, children, foot }: { title: string; text?: ReactNode; scene: SceneName; children?: ReactNode; foot?: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <PageTitle>{title}</PageTitle>
      <header className="flex flex-col justify-between bg-brand px-4 pt-2 md:sticky md:top-0 md:h-dvh md:w-5/12 md:px-8 md:pt-12 lg:px-16">
        <Logo href={PATHS.home} />
        <Scene key={scene} name={scene} on="brand" className={cn("mx-auto h-30", scene === "team" ? "md:h-51" : "md:h-69")} />
      </header>
      <main className="flex flex-1 flex-col items-center justify-center px-4 pt-7 pb-8 max-md:justify-start md:px-8 md:py-14">
        <div className="flex w-full max-w-form flex-col gap-6 max-md:max-w-none">
          <div className="flex flex-col gap-2">
            <h1 className="text-page-phone font-semibold wrap-break-word">{title}</h1>
            {text && <p className="text-body wrap-break-word text-muted-foreground">{text}</p>}
          </div>
          {children}
          {foot && <div className="flex min-h-target-min flex-wrap items-center justify-center gap-x-2 text-small text-muted-foreground">{foot}</div>}
        </div>
      </main>
    </div>
  );
}
