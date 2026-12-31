CREATE TABLE "improvements" (
	"id" text PRIMARY KEY NOT NULL,
	"project_id" text NOT NULL,
	"name" text NOT NULL,
	"text" text NOT NULL,
	"seen_at" timestamp with time zone,
	"reply" text,
	"replied_by" text,
	"replied_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "projects" ADD COLUMN "portal_token" text;--> statement-breakpoint
UPDATE "projects" SET "portal_token" = replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');--> statement-breakpoint
ALTER TABLE "projects" ALTER COLUMN "portal_token" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "projects" ADD COLUMN "agreement_changes" jsonb DEFAULT '[]'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "projects" ADD COLUMN "deleted_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "projects" ADD COLUMN "told_deleted" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "requests" ADD COLUMN "improvement_id" text;--> statement-breakpoint
ALTER TABLE "improvements" ADD CONSTRAINT "improvements_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "improvements_project_id_index" ON "improvements" USING btree ("project_id");--> statement-breakpoint
ALTER TABLE "requests" ADD CONSTRAINT "requests_improvement_id_improvements_id_fk" FOREIGN KEY ("improvement_id") REFERENCES "public"."improvements"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "projects" ADD CONSTRAINT "projects_portal_token_unique" UNIQUE("portal_token");--> statement-breakpoint
ALTER TABLE "requests" ADD CONSTRAINT "requests_improvement_id_unique" UNIQUE("improvement_id");