CREATE TABLE "accounts" (
	"id" text PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"email_confirmed_at" timestamp with time zone,
	"new_email" text,
	"password_hash" text,
	"google_id" text,
	"terms_accepted_at" timestamp with time zone DEFAULT now() NOT NULL,
	"business_name" text,
	"currency" text DEFAULT 'USD' NOT NULL,
	"hourly_rate" numeric(12, 2),
	"time_zone" text DEFAULT 'UTC' NOT NULL,
	"email_answers" boolean DEFAULT true NOT NULL,
	"email_no_answer" boolean DEFAULT true NOT NULL,
	"active_project_id" text,
	"plan" text DEFAULT 'free' NOT NULL,
	"customer_id" text,
	"subscription_id" text,
	"card" text,
	"renews_at" timestamp with time zone,
	"ends_at" timestamp with time zone,
	"pay_by" timestamp with time zone,
	"pay_retry_at" timestamp with time zone,
	"ended_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "accounts_email_unique" UNIQUE("email"),
	CONSTRAINT "accounts_google_id_unique" UNIQUE("google_id"),
	CONSTRAINT "accounts_customer_id_unique" UNIQUE("customer_id")
);
--> statement-breakpoint
CREATE TABLE "attempts" (
	"key" text PRIMARY KEY NOT NULL,
	"count" integer NOT NULL,
	"reset_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "data_exports" (
	"id" text PRIMARY KEY NOT NULL,
	"account_id" text NOT NULL,
	"content" text NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "email_links" (
	"hash" text PRIMARY KEY NOT NULL,
	"account_id" text NOT NULL,
	"kind" text NOT NULL,
	"email" text NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "handled_events" (
	"id" text PRIMARY KEY NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "messages" (
	"id" text PRIMARY KEY NOT NULL,
	"request_id" text NOT NULL,
	"from" text NOT NULL,
	"name" text NOT NULL,
	"text" text NOT NULL,
	"read_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "outbox" (
	"id" text PRIMARY KEY NOT NULL,
	"to" text NOT NULL,
	"from" text NOT NULL,
	"subject" text NOT NULL,
	"html" text NOT NULL,
	"text" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "projects" (
	"id" text PRIMARY KEY NOT NULL,
	"account_id" text NOT NULL,
	"name" text NOT NULL,
	"client" text NOT NULL,
	"client_email" text NOT NULL,
	"currency" text NOT NULL,
	"agreed_budget" numeric(12, 2) NOT NULL,
	"agreed_deadline" date NOT NULL,
	"hourly_rate" numeric(12, 2) NOT NULL,
	"deliverables" jsonb NOT NULL,
	"exclusions" jsonb NOT NULL,
	"revision_limit" integer NOT NULL,
	"closed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "requests" (
	"id" text PRIMARY KEY NOT NULL,
	"project_id" text NOT NULL,
	"status" text DEFAULT 'draft' NOT NULL,
	"form" jsonb NOT NULL,
	"title" text DEFAULT '' NOT NULL,
	"client_message" text DEFAULT '' NOT NULL,
	"reason" text DEFAULT '' NOT NULL,
	"scope" text DEFAULT 'out' NOT NULL,
	"received_on" date,
	"hours" numeric(12, 2),
	"cost" numeric(12, 2) DEFAULT 0 NOT NULL,
	"extra_days" integer DEFAULT 0 NOT NULL,
	"token" text NOT NULL,
	"sent_at" timestamp with time zone,
	"sent_by" text,
	"sent_message" text,
	"resent_at" timestamp with time zone,
	"email_id" text,
	"email_state" text,
	"email_state_at" timestamp with time zone,
	"reminded_at" timestamp with time zone,
	"answered_at" timestamp with time zone,
	"answered_by" text,
	"client_comment" text,
	"answer_seen_at" timestamp with time zone,
	"budget_before" numeric(12, 2),
	"budget_after" numeric(12, 2),
	"deadline_before" date,
	"deadline_after" date,
	"withdrawn_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "requests_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE "sessions" (
	"hash" text PRIMARY KEY NOT NULL,
	"account_id" text NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "data_exports" ADD CONSTRAINT "data_exports_account_id_accounts_id_fk" FOREIGN KEY ("account_id") REFERENCES "public"."accounts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "email_links" ADD CONSTRAINT "email_links_account_id_accounts_id_fk" FOREIGN KEY ("account_id") REFERENCES "public"."accounts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "messages" ADD CONSTRAINT "messages_request_id_requests_id_fk" FOREIGN KEY ("request_id") REFERENCES "public"."requests"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "projects" ADD CONSTRAINT "projects_account_id_accounts_id_fk" FOREIGN KEY ("account_id") REFERENCES "public"."accounts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "requests" ADD CONSTRAINT "requests_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_account_id_accounts_id_fk" FOREIGN KEY ("account_id") REFERENCES "public"."accounts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "data_exports_account_id_index" ON "data_exports" USING btree ("account_id");--> statement-breakpoint
CREATE INDEX "email_links_account_id_index" ON "email_links" USING btree ("account_id");--> statement-breakpoint
CREATE INDEX "messages_request_id_index" ON "messages" USING btree ("request_id");--> statement-breakpoint
CREATE INDEX "projects_account_id_index" ON "projects" USING btree ("account_id");--> statement-breakpoint
CREATE INDEX "requests_project_id_index" ON "requests" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "requests_email_id_index" ON "requests" USING btree ("email_id");--> statement-breakpoint
CREATE INDEX "sessions_account_id_index" ON "sessions" USING btree ("account_id");