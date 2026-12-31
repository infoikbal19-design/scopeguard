import type { ReactNode } from "react";
import { threadTime } from "@/lib/text";
import type { ThreadMessage } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Portrait, type Person } from "./art";

/** Words with the face of the person who said them. */
export function Bubble({ from, className, children }: { from: Person; className?: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <Portrait of={from} />
      <div className={cn("flex min-w-0 flex-1 flex-col gap-1 rounded-panel rounded-tl-check px-4.5 py-3.5 text-body wrap-break-word whitespace-pre-line", className ?? (from === "client" ? "bg-blush-subtle" : "bg-sky-subtle"))}>{children}</div>
    </div>
  );
}

/** Questions and replies. The designer and the client see the same thread, each with their own side in green. */
export function MessageThread({ messages, reader }: { messages: ThreadMessage[]; reader: ThreadMessage["from"] }) {
  return (
    <ul className="flex flex-col gap-3">
      {messages.map((m) => (
        <li key={m.id}>
          <Bubble from={m.from} className={m.from === reader ? "bg-primary-subtle" : undefined}>
            <span className="flex flex-wrap justify-between gap-x-4 text-small">
              <span className="min-w-0 font-semibold wrap-break-word">{m.from === reader && reader === "client" ? "You" : m.name}</span>
              <span className="text-muted-foreground tabular-nums">{threadTime(m.at)}</span>
            </span>
            <p>{m.text}</p>
          </Bubble>
        </li>
      ))}
    </ul>
  );
}
