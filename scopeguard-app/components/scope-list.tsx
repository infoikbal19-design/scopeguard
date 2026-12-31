import { Check, X } from "lucide-react";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

function Group({ title, items, icon: Icon }: { title: string; items: string[]; icon: typeof Check }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <h3 className="text-small font-medium text-muted-foreground">{title}</h3>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 py-0.5 text-body">
            <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Agreement({ project, sideBySide }: { project: Project; sideBySide?: boolean }) {
  return (
    <section aria-labelledby="agreement" className="flex flex-col gap-4">
      <h2 id="agreement" className="text-heading font-semibold">What you agreed</h2>
      <div className={cn("flex flex-col gap-6", sideBySide && "md:flex-row")}>
        <Group title="Included" items={project.deliverables} icon={Check} />
        <Group title="Not included" items={project.exclusions} icon={X} />
      </div>
    </section>
  );
}
