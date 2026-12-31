import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const style = "focus-ring inline-flex min-h-target-min w-fit items-center gap-1.5 rounded-piece text-left text-small font-semibold underline-offset-4 hover:underline [&_svg]:size-4 [&_svg]:shrink-0";

/** Looks like a link. With `href` it is one, and without it is a button. `plain` gives it the colour of text, for bars and coloured backgrounds. */
export function TextLink({ className, plain, ...props }: { plain?: boolean } & ((ComponentProps<typeof Link> & { href: string }) | (ComponentProps<"button"> & { href?: undefined }))) {
  const look = cn(style, plain ? "text-foreground" : "text-primary", className);
  if (props.href !== undefined) return <Link {...props} className={look} />;
  return <button type="button" {...props} className={look} />;
}
/** Inside a sentence, where a tall target would push the lines apart. */
export const inlineLink = "focus-ring rounded-check font-medium text-primary underline underline-offset-4";
