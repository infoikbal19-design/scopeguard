import Link from "next/link";
import { cn } from "@/lib/utils";

/** Each tab has its own address, so Back works. */
export function Tabs({ label, tabs }: { label: string; tabs: { name: string; href: string; on: boolean }[] }) {
  return (
    <nav aria-label={label} className="flex w-full gap-1 rounded-panel bg-muted p-1 md:w-fit">
      {tabs.map((t) => (
        <Link key={t.href} href={t.href} replace scroll={false} aria-current={t.on ? "page" : undefined}
          className={cn("focus-ring flex min-h-target-min items-center justify-center rounded-control px-3 text-center text-body transition-colors max-md:flex-1 md:px-5", t.on ? "bg-brand font-semibold text-white" : "font-medium text-muted-foreground hover:text-foreground")}>{t.name}</Link>
      ))}
    </nav>
  );
}
