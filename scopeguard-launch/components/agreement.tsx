import { includedLines } from "@/lib/text";
import type { Agreement as AgreementData } from "@/lib/types";
import { cn } from "@/lib/utils";
import { MarkedList, Section } from "./ui/blocks";

export function Agreement({ project, sideBySide }: { project: AgreementData; sideBySide?: boolean }) {
  const groups = [["Included", "yes", includedLines(project)], ["Not included", "no", project.exclusions]] as const;
  return (
    <Section card title="What you agreed" className="gap-5">
      <div className={cn("flex flex-col gap-6 divide-border max-md:divide-y", sideBySide ? "md:flex-row" : "divide-y")}>
        {groups.filter(([, , items]) => items.length).map(([title, mark, items]) => (
          <div key={title} className={cn("flex min-w-0 flex-1 flex-col gap-3 not-last:max-md:pb-6", !sideBySide && "not-last:pb-6")}>
            <h3 className="text-small font-semibold text-muted-foreground">{title}</h3>
            <MarkedList mark={mark} items={items} />
          </div>
        ))}
      </div>
    </Section>
  );
}
