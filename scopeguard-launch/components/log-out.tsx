"use client";

import { LogOut as LogOutIcon } from "lucide-react";
import { logOutAction } from "@/app/actions/auth";
import { useAction } from "@/hooks/use-action";
import { PATHS } from "@/lib/site";
import { Button } from "./ui/button";
import { TextLink } from "./ui/text-link";

/** A full page load follows, so that nothing of the account stays in the browser's memory. */
export function LogOut({ button = false }: { button?: boolean }) {
  const out = useAction(logOutAction);
  const press = async () => { if ((await out.run())?.ok) location.assign(PATHS.login); };
  if (!button) return <TextLink onClick={press}>{out.problem ? "Log out did not work. Try again" : "Log out"}</TextLink>;
  return <Button variant="outline" onClick={press} busy={out.busy && "Logging out…"}><LogOutIcon aria-hidden />{out.problem ? "Try again" : "Log out"}</Button>;
}
