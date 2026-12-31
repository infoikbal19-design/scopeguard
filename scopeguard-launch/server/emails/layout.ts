import "server-only";
import type { SceneName } from "@/components/art";
import { pictureName, pictureUrl } from "@/lib/pictures";
import { NAME } from "@/lib/site";
import type { Comparison } from "@/lib/text";
import { threadTime } from "@/lib/text";
import { COLORS as C, TEXT } from "@/lib/tokens";
import type { ThreadMessage } from "@/lib/types";
import { config } from "../config";

/** An email is a list of blocks. Each block knows how to be HTML and how to be plain text. */
type Block = { html: string; text: string };
/** `from` is the designer's business, when a client gets the email. Then the top is pink, with the designer's face. */
export type Email = { scene: SceneName; from?: string; subject: string; preview: string; title: string; blocks: Block[]; foot: string };

export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const size = (name: keyof typeof TEXT) => `font-size:${TEXT[name][0]}px;line-height:${TEXT[name][1]}px;`;
const line = (s: string, style: string, tag = "p") => `<${tag} style="margin:0;${style}">${escapeHtml(s).replace(/\n/g, "<br>")}</${tag}>`;
const gap = (html: string, top = 24) => `<div style="padding-top:${top}px">${html}</div>`;
const label = (s: string) => line(s, `${size("small")}color:${C["muted-foreground"]};font-weight:500;`);

export const p = (s: string): Block => ({ html: gap(line(s, size("body"))), text: s });
export const small = (s: string): Block => ({ html: gap(line(s, `${size("small")}color:${C["muted-foreground"]};`)), text: s });

/** `fallback` also shows the link as text, for the emails that are useless without it. */
export function button(text: string, url: string, { quiet = false, fallback = false } = {}): Block {
  const [back, front, edge] = quiet ? [C.card, C.foreground, C.input] : [C.primary, C["primary-foreground"], C.primary];
  const link = `<a href="${escapeHtml(url)}" style="display:inline-block;padding:11px 18px;border:1.5px solid ${edge};border-radius:14px;background:${back};color:${front};${size("body")}font-weight:600;text-decoration:none">${escapeHtml(text)}</a>`;
  return { html: gap(link) + (fallback ? small(`If the button does not work, copy this link: ${url}`).html : ""), text: `${text}: ${url}` };
}

export function facts(items: [string, string][]): Block {
  return { html: items.map(([k, v]) => gap(label(k) + line(v, size("body")), 16)).join(""), text: items.map(([k, v]) => `${k}: ${v}`).join("\n") };
}

const PIECE = { asked: `background:${C.butter}`, agreed: `background:${C.mint}`, refused: `border:1.5px dashed ${C.input}` };
/** The agreement bar of the screens, as a table, because every email app can draw one. */
function agreementBar({ bar }: Comparison["rows"][number], piece: Comparison["piece"]) {
  const added = bar.piece ? Math.min(70, Math.max(8, Math.round((bar.piece / (bar.agreed + bar.piece)) * 100))) : 0;
  const part = (width: number, style: string) => `<td width="${width}%" height="22" style="border-radius:8px;${style};font-size:0">&nbsp;</td>`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:12px"><tr>${part(100 - added, `background:${C.brand}`)}${added ? `<td width="4"></td>${part(added, PIECE[piece])}` : ""}</tr></table>`;
}
function compared({ labels, rows, piece }: Comparison): Block {
  const cell = (name: string, value: string, strong: boolean) =>
    `<td style="padding:8px 16px 0 0;vertical-align:bottom;${strong ? "" : "width:112px;"}">${line(name, `${size("small")}color:${C["muted-foreground"]};`)}${line(value, strong ? `${size("display")}font-weight:600;` : `font-size:${TEXT.heading[0]}px;line-height:${TEXT.display[1]}px;color:${C["muted-foreground"]};`)}</td>`;
  const html = rows.map((r, i) => `<div style="${i ? `margin-top:20px;border-top:1px solid ${C.border};` : ""}padding-top:20px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td>${line(r.name, `${size("body")}font-weight:600;`)}</td><td align="right">${line(r.note, `${size("small")}color:${C["muted-foreground"]};`)}</td></tr></table>
<table role="presentation" cellpadding="0" cellspacing="0"><tr>${cell(labels[0], r.before, false)}${cell(labels[1], r.after, true)}</tr></table>${agreementBar(r, piece)}</div>`).join("");
  return { html, text: rows.map((r) => `${r.name} (${r.note}). ${labels[0]}: ${r.before}. ${labels[1]}: ${r.after}.`).join("\n") };
}

export function summary(title: string, { parts = [], comparison }: { parts?: [string, string][]; comparison?: Comparison } = {}): Block {
  const inner = [parts.length ? facts(parts) : null, comparison ? compared(comparison) : null].filter((b) => b !== null);
  return {
    html: gap(`<div style="border:1px solid ${C.border};border-radius:24px;padding:24px">${line(title, `${size("heading")}font-weight:600;`, "h2")}${inner.map((b) => b.html).join("")}</div>`),
    text: [title, ...inner.map((b) => b.text)].join("\n"),
  };
}

export function thread(messages: ThreadMessage[], reader: ThreadMessage["from"]): Block {
  const name = (m: ThreadMessage) => (m.from === reader ? "You" : m.name);
  return {
    html: messages.map((m, i) => gap(`<div style="border-radius:4px 18px 18px 18px;padding:14px 18px;background:${m.from === "client" ? C["blush-subtle"] : C["sky-subtle"]}">${line(`${name(m)}, ${threadTime(m.at)}`, `${size("small")}font-weight:500;`)}${line(m.text, `${size("body")}padding-top:4px;`)}</div>`, i ? 8 : 24)).join(""),
    text: messages.map((m) => `${name(m)}, ${threadTime(m.at)}:\n${m.text}`).join("\n\n"),
  };
}

/** The logo or the designer, and somebody who fits the news. The pictures come from `npm run pictures`. */
function header(scene: SceneName, from?: string) {
  const [mark, name, back, front] = from ? ["designer", from, C.blush, C.foreground] : ["logo", NAME, C.brand, C.white];
  const picture = (file: string, height: number, style: string) => `<img src="${escapeHtml(pictureUrl(config.appUrl, file))}" height="${height}" alt="" style="height:${height}px;width:auto;border:0;${style}">`;
  return `<table role="presentation" class="top" width="100%" cellpadding="0" cellspacing="0" style="background:${back}"><tr>
<td style="padding:24px 0 16px 32px;vertical-align:top">${picture(mark, from ? 36 : 28, "vertical-align:middle;margin-right:10px")}<span style="vertical-align:middle;color:${front};${size("heading")}font-weight:600">${escapeHtml(name)}</span></td>
<td align="right" style="padding:24px 32px 0 16px;vertical-align:bottom;font-size:0">${picture(pictureName(scene, from ? "blush" : "brand"), 112, "display:inline-block")}</td></tr></table>`;
}
/** A phone has no room for the name and the picture side by side. */
const PHONE = `@media (max-width:480px){.top td{display:block;padding:20px 16px 0!important}.top img[height="112"]{height:88px!important}.body{padding:28px 16px!important}.foot{padding:16px 16px 24px!important}}`;

export function render({ scene, from, subject, preview, title, blocks, foot }: Email) {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escapeHtml(subject)}</title><style>${PHONE}</style></head>
<body style="margin:0;background:${C.background};color:${C.foreground};font-family:Geist,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;overflow-wrap:anywhere">
<div style="display:none;max-height:0;overflow:hidden">${escapeHtml(preview)}</div>
<div style="max-width:640px;margin:0 auto;background:${C.card}">${header(scene, from)}<div class="body" style="padding:32px">${line(title, `${size("page-phone")}font-weight:600;`, "h1")}${blocks.map((b) => b.html).join("")}</div>
<div class="foot" style="border-top:1px solid ${C.border};padding:16px 32px 24px">${line(foot, `${size("small")}color:${C["muted-foreground"]};`)}</div></div></body></html>`;
  return { subject, html, text: [title, ...blocks.map((b) => b.text), "--", foot].join("\n\n") };
}

export const designerFoot = `You get this because you have a ${NAME} account.`;
