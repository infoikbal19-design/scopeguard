import { boolean, date, index, integer, jsonb, numeric, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import type { RequestForm } from "@/lib/validation";

const id = () => text("id").primaryKey().$defaultFn(() => crypto.randomUUID());
const at = (name: string) => timestamp(name, { withTimezone: true });
const createdAt = () => at("created_at").notNull().defaultNow();
const amount = (name: string) => numeric(name, { precision: 12, scale: 2, mode: "number" });

export const accounts = pgTable("accounts", {
  id: id(),
  email: text("email").notNull().unique(),
  emailConfirmedAt: at("email_confirmed_at"),
  /** The new address, until its link is opened. */
  newEmail: text("new_email"),
  passwordHash: text("password_hash"),
  googleId: text("google_id").unique(),
  termsAcceptedAt: at("terms_accepted_at").notNull().defaultNow(),
  businessName: text("business_name"),
  currency: text("currency").notNull().default("USD"),
  hourlyRate: amount("hourly_rate"),
  timeZone: text("time_zone").notNull().default("UTC"),
  emailAnswers: boolean("email_answers").notNull().default(true),
  emailNoAnswer: boolean("email_no_answer").notNull().default(true),
  /** The project that stays active when the free plan has too many. */
  activeProjectId: text("active_project_id"),
  plan: text("plan", { enum: ["free", "paid"] }).notNull().default("free"),
  customerId: text("customer_id").unique(),
  subscriptionId: text("subscription_id"),
  card: text("card"),
  renewsAt: at("renews_at"),
  /** Set when the plan was cancelled and is still running. */
  endsAt: at("ends_at"),
  /** Set while a renewal is failing. */
  payBy: at("pay_by"),
  payRetryAt: at("pay_retry_at"),
  /** When the last paid plan ended. */
  endedAt: at("ended_at"),
  createdAt: createdAt(),
});

const accountId = () => text("account_id").notNull().references(() => accounts.id, { onDelete: "cascade" });

/** Only a hash is stored, so a copy of the database cannot be used to log in. */
export const sessions = pgTable("sessions", { hash: text("hash").primaryKey(), accountId: accountId(), expiresAt: at("expires_at").notNull(), createdAt: createdAt() }, (t) => [index().on(t.accountId)]);

/** Links in emails: confirm an address, or choose a new password. */
export const emailLinks = pgTable("email_links", {
  hash: text("hash").primaryKey(), accountId: accountId(),
  kind: text("kind", { enum: ["confirm", "change", "reset"] }).notNull(),
  email: text("email").notNull(), expiresAt: at("expires_at").notNull(), createdAt: createdAt(),
}, (t) => [index().on(t.accountId)]);

export const projects = pgTable("projects", {
  id: id(), accountId: accountId(),
  name: text("name").notNull(), client: text("client").notNull(), clientEmail: text("client_email").notNull(),
  currency: text("currency").notNull(),
  agreedBudget: amount("agreed_budget").notNull(), agreedDeadline: date("agreed_deadline").notNull(), hourlyRate: amount("hourly_rate").notNull(),
  deliverables: jsonb("deliverables").$type<string[]>().notNull(), exclusions: jsonb("exclusions").$type<string[]>().notNull(),
  revisionLimit: integer("revision_limit").notNull(),
  /** Long and random. Anyone who has it can read the project and answer its requests. */
  portalToken: text("portal_token").notNull().unique(),
  /** When the client could see that the agreement changed. */
  agreementChanges: jsonb("agreement_changes").$type<string[]>().notNull().default([]),
  closedAt: at("closed_at"),
  /** Set while the project can still be restored. `toldDeleted` means that the client got an email about it. */
  deletedAt: at("deleted_at"), toldDeleted: boolean("told_deleted").notNull().default(false),
  createdAt: createdAt(),
}, (t) => [index().on(t.accountId)]);

/** What a client suggested in the portal. */
export const improvements = pgTable("improvements", {
  id: id(),
  projectId: text("project_id").notNull().references(() => projects.id, { onDelete: "cascade" }),
  name: text("name").notNull(), text: text("text").notNull(),
  seenAt: at("seen_at"), reply: text("reply"), repliedBy: text("replied_by"), repliedAt: at("replied_at"),
  createdAt: createdAt(),
}, (t) => [index().on(t.projectId)]);

export const requests = pgTable("requests", {
  id: id(),
  projectId: text("project_id").notNull().references(() => projects.id, { onDelete: "cascade" }),
  status: text("status", { enum: ["draft", "included", "pending", "approved", "declined", "withdrawn"] }).notNull().default("draft"),
  /** The form as it was typed. The columns below are filled in when it is sent or included. */
  form: jsonb("form").$type<RequestForm>().notNull(),
  title: text("title").notNull().default(""), clientMessage: text("client_message").notNull().default(""), reason: text("reason").notNull().default(""),
  scope: text("scope", { enum: ["in", "out"] }).notNull().default("out"), receivedOn: date("received_on"),
  hours: amount("hours"), cost: amount("cost").notNull().default(0), extraDays: integer("extra_days").notNull().default(0),
  /** The improvement that this request answers. One request for each, at most. */
  improvementId: text("improvement_id").unique().references(() => improvements.id, { onDelete: "set null" }),
  sentAt: at("sent_at"), sentBy: text("sent_by", { enum: ["email", "link"] }), sentMessage: text("sent_message"), resentAt: at("resent_at"),
  emailId: text("email_id"), emailState: text("email_state", { enum: ["sent", "delivered", "failed"] }), emailStateAt: at("email_state_at"),
  remindedAt: at("reminded_at"),
  answeredAt: at("answered_at"), answeredBy: text("answered_by"), clientComment: text("client_comment"), answerSeenAt: at("answer_seen_at"),
  budgetBefore: amount("budget_before"), budgetAfter: amount("budget_after"), deadlineBefore: date("deadline_before"), deadlineAfter: date("deadline_after"),
  withdrawnAt: at("withdrawn_at"),
  createdAt: createdAt(), updatedAt: at("updated_at").notNull().defaultNow(),
}, (t) => [index().on(t.projectId), index().on(t.emailId)]);

export const messages = pgTable("messages", {
  id: id(),
  requestId: text("request_id").notNull().references(() => requests.id, { onDelete: "cascade" }),
  from: text("from", { enum: ["client", "designer"] }).notNull(), name: text("name").notNull(), text: text("text").notNull(),
  readAt: at("read_at"), createdAt: createdAt(),
}, (t) => [index().on(t.requestId)]);

export const dataExports = pgTable("data_exports", { id: id(), accountId: accountId(), content: text("content").notNull(), expiresAt: at("expires_at").notNull(), createdAt: createdAt() }, (t) => [index().on(t.accountId)]);

/** Counts repeated tries, such as wrong passwords. */
export const attempts = pgTable("attempts", { key: text("key").primaryKey(), count: integer("count").notNull(), resetAt: at("reset_at").notNull() });

/** Notices from outside services that were handled, so that none counts twice. */
export const handledEvents = pgTable("handled_events", { id: text("id").primaryKey(), createdAt: createdAt() });

/** Local mode only: emails are kept here instead of being sent. */
export const outbox = pgTable("outbox", { id: id(), to: text("to").notNull(), from: text("from").notNull(), subject: text("subject").notNull(), html: text("html").notNull(), text: text("text").notNull(), createdAt: createdAt() });
