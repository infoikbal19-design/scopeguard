import { toCents } from "./calculations";
import { LIMITS } from "./site";
import { CURRENCIES, currencySign } from "./text";
import type { DateText, Errors } from "./types";

/* One set of rules for each form. The browser uses them while typing, and the
   server uses the same ones before saving. Fields are listed in the order they
   appear on the page, so that focus goes to the first error. */

type Rule<T, K extends keyof T> = (value: T[K], form: T) => string | null;
type Rules<T> = { [K in keyof T]?: Rule<T, K> };
export type Validate<T> = (form: T) => Errors<T>;

const check = <T extends object>(rules: Rules<T>): Validate<T> => (form) => {
  const errors: Errors<T> = {};
  for (const key of Object.keys(rules) as (keyof T & string)[]) {
    const message = rules[key]!(form[key], form);
    if (message) errors[key] = message;
  }
  return errors;
};

/** Reads "1,200" or "52.5". Anything else, including "-5", is null. */
export function parseNumber(text: string): number | null {
  const clean = text.replace(/[,\s]/g, "");
  return /^(\d+\.?\d*|\.\d+)$/.test(clean) ? Number(clean) : null;
}
const MOST = 99_999_999;
const inRange = (n: number | null, least: number) => (n !== null && n >= least && n <= MOST ? n : null);
export const parseCost = (t: string) => { const n = inRange(parseNumber(t), 0); return n === null ? null : toCents(n); };
export const parseAmount = (t: string) => { const n = parseCost(t); return n ? n : null; };
export const parseHours = parseAmount;
export const parseWhole = (t: string) => { const n = inRange(parseNumber(t), 0); return n !== null && Number.isInteger(n) && n <= 3650 ? n : null; };

export const isEmail = (s: string) => s.length <= 254 && /^[^\s@<>"(),;:\\]+@[^\s@<>"(),;:\\]+\.[^\s@.<>"(),;:\\]{2,}$/.test(s);
export const isDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);

/* Rules that several forms share */
const needed = (message: string, most: number = LIMITS.text) => (value: string) =>
  !value.trim() ? message : value.trim().length > most ? `Shorten this to ${most} characters or fewer.` : null;
const atMost = (what: string, most: number) => (value: string) => (value.trim().length > most ? `Shorten ${what} to ${most} characters or fewer.` : null);
const both = <T,>(...rules: ((v: T) => string | null)[]) => (v: T) => rules.reduce<string | null>((found, rule) => found ?? rule(v), null);
const email = (value: string) => (isEmail(value.trim()) ? null : "Enter an email address like name@example.com.");
const password = (value: string) => (value.length < LIMITS.password ? `Use at least ${LIMITS.password} characters.` : value.length > 200 ? "Use 200 characters or fewer." : null);
const moreThanZero = (currency: string) => (value: string) => (parseAmount(value) === null ? `Enter more than ${currencySign(currency)}0.` : null);

/* Accounts */
export type SignupForm = { email: string; password: string; terms: boolean };
export const validateSignup = check<SignupForm>({ email, password, terms: (on) => (on ? null : "Accept the terms and the privacy policy to continue.") });

export type LoginForm = { email: string; password: string };
export const validateLogin = check<LoginForm>({ email: needed("Enter your email address."), password: needed("Enter your password.") });

export type EmailForm = { email: string };
export const validateEmail = check<EmailForm>({ email });

export type NewPasswordForm = { password: string; repeat: string };
export const validateNewPassword = check<NewPasswordForm>({ password, repeat: (v, f) => (v === f.password ? null : "The two passwords do not match.") });

export type ChangePasswordForm = { current: string; password: string };
export const validateChangePassword = check<ChangePasswordForm>({ current: needed("Enter your current password."), password });

export type ChangeEmailForm = { email: string; password: string };
export const validateChangeEmail = check<ChangeEmailForm>({ email, password: needed("Enter your password.") });

export type BusinessForm = { businessName: string; currency: string; hourlyRate: string };
export const validateBusiness = check<BusinessForm>({
  businessName: needed("Add the name your clients know you by.", LIMITS.name),
  currency: (v) => (v in CURRENCIES ? null : "Choose a currency."),
  hourlyRate: (v, f) => moreThanZero(f.currency in CURRENCIES ? f.currency : "USD")(v),
});

/* Projects */
export type ProjectForm = {
  name: string; client: string; clientEmail: string; budget: string; deadline: DateText; hourlyRate: string;
  deliverables: string[]; exclusions: string[]; revisions: string;
};
export const EMPTY_PROJECT: ProjectForm = { name: "", client: "", clientEmail: "", budget: "", deadline: "", hourlyRate: "", deliverables: [], exclusions: [], revisions: "" };
/** Trims a list and drops empty lines. */
export const cleanList = (items: string[]) => items.map((s) => s.trim()).filter(Boolean);
const list = (items: string[]) =>
  items.length > LIMITS.listItems ? `Use ${LIMITS.listItems} lines or fewer.` : items.some((s) => s.length > 200) ? "Keep each line to 200 characters or fewer." : null;
export const validateProject = (currency: string) => check<ProjectForm>({
  name: needed("Add a project name.", LIMITS.title),
  client: needed("Add your client’s name.", LIMITS.name),
  clientEmail: email,
  budget: moreThanZero(currency),
  deadline: (v) => (isDate(v) ? null : "Choose a deadline."),
  hourlyRate: moreThanZero(currency),
  deliverables: (items) => (cleanList(items).length ? list(items) : "Add at least one thing that is included."),
  exclusions: list,
  revisions: (v) => (parseWhole(v) === null ? "Enter a whole number, 0 or more." : null),
});

/* Requests */
export type RequestForm = {
  clientMessage: string; title: string; receivedOn: DateText; scope: "in" | "out" | null; reason: string;
  hours: string; extraDays: string; cost: string;
  /** Once the designer types a cost, it is theirs. Hours no longer change it. */
  costEdited: boolean;
};
export const EMPTY_REQUEST: RequestForm = { clientMessage: "", title: "", receivedOn: "", scope: null, reason: "", hours: "", extraDays: "", cost: "0", costEdited: false };
const priced = (rule: (v: string) => string | null) => (v: string, form: RequestForm) => (form.scope === "out" ? rule(v) : null);
export const validateRequest = (today: DateText) => check<RequestForm>({
  clientMessage: needed("Add what your client asked for."),
  title: both((v) => (v.trim().length < 3 ? "Add a title of at least 3 characters." : null), atMost("the title", LIMITS.title)),
  receivedOn: (v) => (isDate(v) && v <= today ? null : "Choose today or an earlier date."),
  scope: (v) => (v === "in" || v === "out" ? null : "Choose whether this is in scope or out of scope."),
  reason: needed("Add a short reason. Your client will see it if you send this."),
  hours: priced((v) => (parseHours(v) === null ? "Enter more than 0 hours." : null)),
  extraDays: priced((v) => (parseWhole(v) === null ? "Enter a whole number, 0 or more." : null)),
  cost: priced((v) => (parseCost(v) === null ? "Enter 0 or more. Use 0 if there is no charge." : null)),
});

/** The price typed so far, or null while it cannot be used. */
export function priceOf(form: RequestForm) {
  const [hours, cost, extraDays] = [parseHours(form.hours), parseCost(form.cost), parseWhole(form.extraDays)];
  return form.scope === "out" && hours !== null && cost !== null && extraDays !== null ? { hours, cost, extraDays } : null;
}

export type SendForm = { to: string; message: string };
export const validateSend = check<SendForm>({ to: email, message: atMost("the message", LIMITS.message) });

/* Messages and answers */
export type ReplyForm = { reply: string };
export const validateReply = check<ReplyForm>({ reply: both(needed("Write a reply before sending."), atMost("your reply", LIMITS.message)) });

const clientName = both(needed("Add your name."), atMost("your name", LIMITS.name));
export type QuestionForm = { name: string; question: string };
export const validateQuestion = check<QuestionForm>({ name: clientName, question: both(needed("Write your question before sending."), atMost("your question", LIMITS.message)) });

export type ImprovementForm = { name: string; text: string };
export const validateImprovement = check<ImprovementForm>({ name: clientName, text: both(needed("Write what you would like to add or change."), (v) => (v.trim().length > LIMITS.message ? `Shorten this to ${LIMITS.message} characters or fewer.` : null)) });

export type ApproveForm = { name: string };
export const validateApprove = check<ApproveForm>({ name: both(needed("Add your name to approve this request."), atMost("your name", LIMITS.name)) });

export type DeclineForm = { comment: string };
export const validateDecline = check<DeclineForm>({ comment: atMost("your comment", LIMITS.message) });

/** Server actions can receive anything. This keeps only the fields of the form, and only if their types are right. */
export function readForm<T extends object>(input: unknown, shape: T): T {
  const source = input as Record<string, unknown> | null;
  if (!source || typeof source !== "object") throw new Error("Bad form");
  return Object.fromEntries(Object.entries(shape).map(([key, empty]) => {
    const value = source[key];
    const good = Array.isArray(empty) ? Array.isArray(value) && value.length <= 200 && value.every((v) => typeof v === "string")
      : empty === null ? value === null || typeof value === "string"
      : typeof value === typeof empty;
    if (!good || (typeof value === "string" && value.length > 20_000)) throw new Error(`Bad field: ${key}`);
    return [key, value];
  })) as T;
}
