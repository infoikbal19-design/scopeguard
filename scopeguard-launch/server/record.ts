import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { BADGE_LABEL, compareProject, includedLines, longDate, longDateTime, money, plural, quote, sentences } from "@/lib/text";
import { pictureName, PICTURES } from "@/lib/pictures";
import { NAME } from "@/lib/site";
import { COLORS, TEXT } from "@/lib/tokens";
import type { ChangeRequest, DateText, Improvement } from "@/lib/types";
import type { ProjectPageData } from "./projects";

/* The project record as a PDF. It never shows the hourly rate or the hours. */
const A4 = [595.28, 841.89] as const;
const MARGIN = 48;
const PT = 0.75; // Points in one CSS pixel
type Style = { size?: keyof typeof TEXT; weight?: "Regular" | "Medium" | "SemiBold"; color?: keyof typeof COLORS; /** Space to leave free on the right. */ room?: number };

const color = (name: keyof typeof COLORS) => { const n = parseInt(COLORS[name].slice(1), 16); return rgb((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255); };
const loadFont = (weight: string) => readFile(path.join(process.cwd(), `node_modules/geist/dist/fonts/geist-sans/Geist-${weight}.ttf`));

function answerText(r: ChangeRequest, currency: string) {
  if (r.status === "pending") return `Sent on ${longDate(r.delivery!.sentAt)}. Waiting for an answer.`;
  if (!r.answer) return r.status === "included" ? `Included in the agreement on ${longDate(r.savedAt)}.` : `Withdrawn on ${longDate(r.withdrawnAt!)}.`;
  const { by, at, comment, change: { before, after } } = r.answer;
  if (r.status === "declined") return sentences(`Declined on ${longDateTime(at)}.`, comment && quote(comment));
  return `Approved by ${by} on ${longDateTime(at)}. Budget ${money(before.budget, currency)} to ${money(after.budget, currency)}. Deadline ${longDate(before.deadline)} to ${longDate(after.deadline)}.`;
}

function improvementText(i: Improvement, requests: ChangeRequest[]) {
  const request = requests.find((r) => r.id === i.requestId && r.status !== "draft");
  const result = request ? `${BADGE_LABEL[request.status]}, see ${quote(request.title)}.` : i.reply ? `${i.reply.name} replied: ${quote(i.reply.text)}` : "No reply yet.";
  return `${i.name}, ${longDate(i.at)}. ${result}`;
}

export async function makeRecord({ project: p, requests: all, improvements, current }: ProjectPageData, business: string, today: DateText): Promise<Uint8Array> {
  // Drafts were never shown to the client, so they are not part of the record.
  const requests = all.filter((r) => r.status !== "draft");
  const open = !p.closedAt;
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  const fonts = {} as Record<NonNullable<Style["weight"]>, PDFFont>;
  for (const weight of ["Regular", "Medium", "SemiBold"] as const) fonts[weight] = await pdf.embedFont(await loadFont(weight), { subset: true });
  pdf.setTitle(`${p.name}, project record`);
  pdf.setCreator(NAME);

  const known = new Set(fonts.Regular.getCharacterSet());
  let missing = false;
  const clean = (text: string) => [...text.replace(/\s+/g, " ")].map((c) => { if (known.has(c.codePointAt(0)!)) return c; missing = true; return "?"; }).join("");

  const width = A4[0] - 2 * MARGIN;
  let page: PDFPage = pdf.addPage([...A4]);
  let y = A4[1] - MARGIN;
  const space = (n: number) => { y -= n * PT; };
  /** Starts a new page when there is no room, so nothing is cut in half. */
  const need = (height: number) => { if (y - height < MARGIN + 32) { page = pdf.addPage([...A4]); y = A4[1] - MARGIN; } };

  function wrap(text: string, font: PDFFont, size: number, most: number) {
    const lines: string[] = [];
    let line = "";
    for (const word of clean(text).split(" ")) {
      let rest = word;
      if (line && font.widthOfTextAtSize(`${line} ${rest}`, size) > most) { lines.push(line); line = ""; }
      // A word longer than the line, such as a web address, is split.
      while (font.widthOfTextAtSize(rest, size) > most) {
        let n = rest.length - 1;
        while (n > 1 && font.widthOfTextAtSize(rest.slice(0, n), size) > most) n--;
        lines.push(rest.slice(0, n));
        rest = rest.slice(n);
      }
      line = line ? `${line} ${rest}` : rest;
    }
    return [...lines, line];
  }
  function write(text: string, { size = "small", weight = "Regular", color: name = "foreground", room = 0 }: Style = {}, right?: string) {
    const [px, height] = TEXT[size].map((n) => n * PT);
    const font = fonts[weight];
    const rightWidth = right ? fonts.Medium.widthOfTextAtSize(clean(right), px) : 0;
    wrap(text, font, px, width - room - (right ? rightWidth + 16 : 0)).forEach((line, i) => {
      need(height);
      page.drawText(line, { x: MARGIN, y: y - height * 0.72, size: px, font, color: color(name) });
      if (right && i === 0) page.drawText(clean(right), { x: MARGIN + width - rightWidth, y: y - height * 0.72, size: px, font: fonts.Medium, color: color("foreground") });
      y -= height;
    });
  }
  const rule = () => { space(8); page.drawLine({ start: { x: MARGIN, y }, end: { x: MARGIN + width, y }, thickness: PT, color: color("border") }); space(8); };
  /** Keeps room for the first thing under it, so no heading is left alone at the foot of a page. */
  const heading = (text: string) => { need(160 * PT); space(24); write(text, { size: "heading", weight: "SemiBold" }); space(8); };
  const row = (label: string, value: string) => { need(36 * PT); write(label, {}, value); rule(); };

  // The dark top. Its height follows the title, so it is measured first.
  const scene = await pdf.embedPng(await readFile(path.join(process.cwd(), PICTURES, `${pictureName("yes", "brand")}.png`)));
  const picture = scene.scaleToFit(width, 120 * PT);
  const roomForTitle = picture.width + 24 * PT;
  const [titleSize, titleHeight] = TEXT.page.map((n) => n * PT);
  const sub = `${business} for ${p.client}. ${p.closedAt ? `Closed on ${longDate(p.closedAt)}` : `Still open. Made on ${longDate(today)}`}.`;
  const lines = (text: string, weight: "Regular" | "SemiBold", size: number) => wrap(text, fonts[weight], size, width - roomForTitle).length;
  const top = Math.max(picture.height + 24 * PT, 96 * PT + lines(p.name, "SemiBold", titleSize) * titleHeight + lines(sub, "Regular", TEXT.small[0] * PT) * TEXT.small[1] * PT);
  page.drawRectangle({ x: 0, y: A4[1] - top, width: A4[0], height: top, color: color("brand") });
  page.drawImage(scene, { x: A4[0] - MARGIN - picture.width, y: A4[1] - top, ...picture });
  y = A4[1] - 32 * PT;
  write("Project record", { weight: "Medium", color: "brand-soft", room: roomForTitle });
  space(4);
  write(p.name, { size: "page", weight: "SemiBold", color: "white", room: roomForTitle });
  space(4);
  write(sub, { color: "brand-soft", room: roomForTitle });
  y = A4[1] - top;
  space(8);

  heading(open ? "Figures so far" : "Final figures");
  const added = compareProject(p, current).rows.map((r) => r.note);
  row("Original budget", money(p.agreedBudget, p.currency));
  row(open ? "Approved extra work so far" : "Approved extra work", added[0] === "No change" ? "None" : money(current.budget - p.agreedBudget, p.currency));
  row(open ? "Current budget" : "Final budget", money(current.budget, p.currency));
  row("Original deadline", longDate(p.agreedDeadline));
  row(open ? "Current deadline" : "Final deadline", longDate(current.deadline));

  heading("Requests and answers");
  if (!requests.length) write("No requests. Nothing was added to the original agreement.");
  for (const r of requests) {
    need(96 * PT);
    write(r.title, { weight: "SemiBold" }, r.extraDays ? `${money(r.cost, p.currency)}, ${plural(r.extraDays, "day")}` : money(r.cost, p.currency));
    write(quote(r.clientMessage));
    write(answerText(r, p.currency), { color: "muted-foreground" });
    for (const m of r.messages) write(`${m.name}: ${quote(m.text)}`, { color: "muted-foreground" });
    rule();
  }

  if (improvements.length) {
    heading("Improvements");
    for (const i of improvements) {
      need(64 * PT);
      write(quote(i.text));
      write(improvementText(i, requests), { color: "muted-foreground" });
      rule();
    }
  }

  heading("What was agreed");
  write(`Included: ${includedLines(p).join("; ")}.`);
  if (p.exclusions.length) { space(8); write(`Not included: ${p.exclusions.join("; ")}.`); }
  if (missing) { space(16); write(`Some letters cannot be shown in this file and were replaced with a question mark. The full text is in the project in ${NAME}.`, { color: "muted-foreground" }); }

  const pages = pdf.getPages();
  pages.forEach((each, i) => each.drawText(`Made with ${NAME} on ${longDate(today)}. Page ${i + 1} of ${pages.length}.`, { x: MARGIN, y: MARGIN / 2, size: TEXT.caption[0] * PT, font: fonts.Medium, color: color("muted-foreground") }));
  return pdf.save();
}
