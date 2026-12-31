import type { ReactNode } from "react";

/** `as="h1"` when it is the whole page, such as "Page not found". */
export function EmptyState({ as: Title = "h3", title, text, action }: { as?: "h1" | "h2" | "h3"; title: string; text: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-4 py-6">
      <div className="flex flex-col gap-1">
        <Title className="text-heading font-semibold">{title}</Title>
        <p className="text-body text-muted-foreground">{text}</p>
      </div>
      {action}
    </div>
  );
}
