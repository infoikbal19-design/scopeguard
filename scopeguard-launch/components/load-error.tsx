"use client";

import Link from "next/link";
import { PATHS } from "@/lib/site";
import { AppMessagePage, AppPage } from "./page-shell";
import { Button, Buttons } from "./ui/button";
import { InlineMessage } from "./ui/inline-message";

export type ErrorProps = { error: Error & { digest?: string }; retry: () => void };

/** The dashboard keeps its header, because it is always the same. */
export const ProjectsNotLoaded = ({ retry }: ErrorProps) => (
  <AppPage title="Projects" scene="oops">
    <InlineMessage announce tone="error" title="We could not load your projects" text="They are safe. Check your connection, then try again." />
    <Buttons><Button onClick={retry}>Try again</Button></Buttons>
  </AppPage>
);
export const ProjectNotLoaded = ({ retry }: ErrorProps) => (
  <AppMessagePage crumb="Project" scene="oops" on="sky" title="We could not load this project" text="It is safe. Check your connection, then try again.">
    <Button onClick={retry}>Try again</Button>
    <Button variant="outline" asChild><Link href={PATHS.dashboard}>Go to dashboard</Link></Button>
  </AppMessagePage>
);
export const SomethingWrong = ({ error, retry }: ErrorProps) => (
  <AppMessagePage crumb="Error" scene="oops" on="butter" title="Something went wrong" text="This is a problem on our side. Your saved work is safe.">
    <Button onClick={retry}>Try again</Button>
    <Button variant="outline" asChild><Link href={PATHS.help}>Get help</Link></Button>
    {error.digest && <p className="w-full text-small text-muted-foreground">Error code: {error.digest}</p>}
  </AppMessagePage>
);
