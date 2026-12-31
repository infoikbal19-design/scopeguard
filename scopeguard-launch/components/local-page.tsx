import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { isLocal } from "@/server/config";
import { PublicPage } from "./page-shell";
import { Button } from "./ui/button";

/** Pages that exist only on your own computer. */
export function LocalPage({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  if (!isLocal) notFound();
  return <PublicPage title={title} text={text} scene="calm">{children}</PublicPage>;
}
export const Step = ({ action, name, children }: { action: (form: FormData) => Promise<void>; name?: string; children: string }) => (
  <form action={action}><Button type="submit" variant="outline" name="result" value={name}>{children}</Button></form>
);
