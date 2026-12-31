"use client";

import type { ErrorProps } from "./load-error";
import { MessagePage } from "./page-shell";
import { Button } from "./ui/button";

export const PortalNotLoaded = ({ retry }: ErrorProps) => (
  <MessagePage title="We could not load this project" text="Check your connection, then try again. Nothing has changed." scene="oops" on="blush"><Button onClick={retry}>Try again</Button></MessagePage>
);
