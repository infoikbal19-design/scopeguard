import type { ReactNode } from "react";
import { LoadingTile, BIG_TILE } from "./client-tile";
import { AppPage, ClientPage } from "./page-shell";
import { CardLoading } from "./portal-parts";
import { Card, Late, Skeleton } from "./ui/blocks";

const times = (n: number, make: (i: number) => ReactNode) => Array.from({ length: n }, (_, i) => make(i));
const Lines = () => <Card>{times(3, (i) => <div key={i} className="flex items-center gap-4"><Skeleton className="size-11 shrink-0" /><Skeleton className="h-11 flex-1" /></div>)}</Card>;

/** While a page behind the login loads. */
export const DashboardLoading = () => (
  <AppPage title="Projects" text="Loading your projects">
    <Late label="Loading your projects">
      {times(3, (i) => (
        <Card key={i} className="md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4"><Skeleton className="size-13 shrink-0" /><div className="flex flex-col gap-2"><Skeleton className="h-6 w-48" /><Skeleton className="h-4 w-32" /></div></div>
          <div className="flex gap-4"><Skeleton className="h-10 w-28" /><Skeleton className="h-10 w-28" /></div>
        </Card>
      ))}
    </Late>
  </AppPage>
);
export const ProjectLoading = () => (
  <AppPage title="Loading" heading={<Skeleton className="h-10 w-72 md:h-13" />} avatar={<LoadingTile className={BIG_TILE} />} band={<div className="grid gap-6 md:grid-cols-2 md:gap-10"><Skeleton className="h-28" /><Skeleton className="h-28" /></div>}>
    <Late label="Loading your project"><div className="list-and-side"><Lines /><Skeleton className="h-80" /></div></Late>
  </AppPage>
);
/** The same for the client's pages. */
export const PortalLoading = () => (
  <ClientPage title="Loading" heading={<Skeleton light className="h-10 w-72 md:h-13" />} width="page"><Late label="Loading the project"><div className="list-and-side"><Lines /><Skeleton className="h-60" /></div></Late></ClientPage>
);
/** One request, or "Suggest an improvement". */
export const PortalRequestLoading = () => (
  <ClientPage title="Loading" heading={<Skeleton light className="h-10 w-72 md:h-13" />}><CardLoading label="Loading the page" /></ClientPage>
);
