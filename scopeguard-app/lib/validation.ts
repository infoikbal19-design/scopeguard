import { today, toCents } from "./calculations";
import type { DateText } from "./types";

export type RequestForm = {
  clientMessage: string;
  title: string;
  receivedOn: DateText;
  scope: "in" | "out" | null;
  reason: string;
  hours: string;
  extraDays: string;
  cost: string;
};
export type FormField = keyof RequestForm;
export type FormErrors = Partial<Record<FormField, string>>;

/** The order the fields appear in, so that focus goes to the first error. */
export const FIELD_ORDER: FormField[] = ["clientMessage", "title", "receivedOn", "scope", "reason", "hours", "extraDays", "cost"];

/** Reads "1,200" or "52.5". Anything else, including "-5", is null. */
export function parseNumber(text: string): number | null {
  const clean = text.replace(/[,\s]/g, "");
  return /^(\d+\.?\d*|\.\d+)$/.test(clean) ? Number(clean) : null;
}

export const parseHours = (t: string) => { const n = parseNumber(t); return n !== null && n > 0 ? n : null; };
export const parseCost = (t: string) => { const n = parseNumber(t); return n === null ? null : toCents(n); };
export const parseDays = (t: string) => { const n = parseNumber(t); return n !== null && Number.isInteger(n) ? n : null; };

function checkField(field: FormField, form: RequestForm, now: DateText): string | null {
  const title = form.title.trim();
  switch (field) {
    case "clientMessage": return form.clientMessage.trim() ? null : "Add what your client asked for.";
    case "title":
      if (title.length < 3) return "Add a title of at least 3 characters.";
      return title.length > 80 ? "Shorten the title to 80 characters or fewer." : null;
    case "receivedOn": return form.receivedOn && form.receivedOn <= now ? null : "Choose today or an earlier date.";
    case "scope": return form.scope ? null : "Choose whether this is in scope or out of scope.";
    case "reason": return form.reason.trim() ? null : "Add a short reason. Your client will see it if you send this.";
  }
  if (form.scope !== "out") return null;
  switch (field) {
    case "hours": return parseHours(form.hours) === null ? "Enter more than 0 hours." : null;
    case "extraDays": return parseDays(form.extraDays) === null ? "Enter a whole number, 0 or more." : null;
    case "cost": return parseCost(form.cost) === null ? "Enter 0 or more. Use 0 if there is no charge." : null;
  }
}

export function validateRequest(form: RequestForm, now = today()): FormErrors {
  const errors: FormErrors = {};
  for (const field of FIELD_ORDER) {
    const message = checkField(field, form, now);
    if (message) errors[field] = message;
  }
  return errors;
}

export function validateName(name: string) {
  if (!name.trim()) return "Type your name to approve.";
  return name.trim().length > 80 ? "Shorten the name to 80 characters or fewer." : null;
}

export const validateComment = (comment: string) =>
  comment.trim().length > 500 ? "Shorten the comment to 500 characters or fewer." : null;
