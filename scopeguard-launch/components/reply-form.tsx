"use client";

import { Send } from "lucide-react";
import { useForm } from "@/hooks/use-form";
import { validateReply, type ReplyForm as Values } from "@/lib/validation";
import { Button } from "./ui/button";
import { Field } from "./ui/field";
import { Problem, type Message } from "./ui/inline-message";

type Outcome = { ok: true } | { ok: false; problem: string; errors?: Record<string, string | undefined> };
type Props = {
  id: string; to: string; action: (values: Values) => Promise<Outcome>; onSent: () => void;
  /** Something else was done first, so there is nothing to reply to. */
  closed: Omit<Message, "tone">;
  /** When another button on the page matters more. */
  quiet?: boolean;
};

/** An answer to what a client wrote, to a question or to an improvement. */
export function ReplyForm({ id, to, action, onSent, closed, quiet }: Props) {
  const f = useForm({ id, initial: { reply: "" }, validate: validateReply, action, onOk: () => { f.set("reply", ""); onSent(); f.refresh(); } });
  return (
    <form {...f.form} className="flex flex-col items-start gap-4">
      <Field label="Your reply" multiline help={`${to} gets this by email, and sees it in the portal.`} {...f.field("reply")} />
      <Problem problem={f.problem} messages={{ closed, failed: { title: "We could not send your reply", text: "Your text is still here. Try again." } }} />
      <Button type="submit" variant={quiet ? "outline" : "primary"} busy={f.busy && "Sending…"}><Send aria-hidden />Send reply</Button>
    </form>
  );
}
