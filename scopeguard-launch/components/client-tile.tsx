"use client";

import { useParams } from "next/navigation";
import { useEffect, ViewTransition } from "react";
import { cn } from "@/lib/utils";

const COLORS = ["bg-butter", "bg-sky", "bg-mint"];
/** Clients seen in this tab, so that a project's letter can travel there before the project has loaded. */
const seen = new Map<string, string>();

/** A project is known by its client's first letter. On the way from the dashboard to the project, the letter moves along. */
export function ClientTile({ projectId, client, className }: { projectId: string; client: string; className: string }) {
  useEffect(() => { seen.set(projectId, client); }, [projectId, client]);
  const letter = client.trim().charAt(0).toUpperCase();
  return (
    <ViewTransition name={`client-${projectId}`} share="travel" default="none">
      <span aria-hidden className={cn("flex shrink-0 items-center justify-center rounded-tile font-semibold text-ink", COLORS[(letter.codePointAt(0) ?? 0) % COLORS.length], className)}>{letter}</span>
    </ViewTransition>
  );
}

export function LoadingTile({ className }: { className: string }) {
  const { id } = useParams<{ id?: string }>();
  const client = id && seen.get(id);
  return client ? <ClientTile projectId={id} client={client} className={className} /> : null;
}
/** The size at the top of a project. */
export const BIG_TILE = "size-13 text-title md:size-18 md:text-page-phone";
