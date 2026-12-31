import "server-only";
import { createTransport } from "nodemailer";
import { NAME } from "@/lib/site";
import { config, isLocal } from "../config";
import { getDb, outbox } from "../db";
import { render, type Email } from "./layout";

type Options = { to: string; /** Emails to clients carry the business name, and replies go to the designer. */ sender?: { business: string; replyTo: string } };

/** The service's reason may repeat an email address. The log keeps only enough to recognise it: "an…@gmail.com". */
const maskAddresses = (reason: string) => reason.replace(/([^\s"'<>()@]{1,2})[^\s"'<>()@]*(@[^\s"'<>()]+)/g, "$1…$2").slice(0, 300);

const gmail = () => createTransport({
  host: "smtp.gmail.com", port: 465, secure: true,
  auth: { user: config.email.from, pass: config.email.password },
  connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 10_000,
});

async function deliver(content: Email, { to, sender }: Options): Promise<string> {
  // Nothing typed by a person may add another header or address.
  const name = sender ? `${sender.business.replace(/[^\p{L}\p{N} .&'-]/gu, "").trim()} via ${NAME}` : NAME;
  const from = { name, address: config.email.from };
  const { html, text } = render(content);
  const subject = content.subject.replace(/\s+/g, " ");

  if (isLocal) {
    // Two made-up addresses let you see the states that need a broken inbox (README.md).
    if (to.startsWith("no-service@")) throw new Error("Local stand-in: the email service did not answer");
    const [row] = await (await getDb()).insert(outbox).values({ to, from: `"${name}" <${from.address}>`, subject, html, text }).returning({ id: outbox.id });
    return row.id;
  }
  const sent = await gmail().sendMail({ from, to: { name: "", address: to }, subject, html, text, replyTo: sender && { name: "", address: sender.replyTo } });
  return sent.messageId;
}

/** Sends one email and returns its id. If the email service does not take it, writes why to the log, then throws. */
export async function sendEmail(content: Email, options: Options): Promise<string> {
  try { return await deliver(content, options); } catch (error) { console.error("Email not sent", { error: maskAddresses(String(error)) }); throw error; }
}

/** For news that must not undo what already happened. Tries twice, then carries on. */
export async function notify(content: Email, options: Options) {
  const send = () => sendEmail(content, options);
  return send().catch(send).catch(() => null);
}
