ALTER TABLE "jobs" ALTER COLUMN "status" SET DEFAULT 'PUBLISHED'::"job_status";--> statement-breakpoint
ALTER TABLE "jobs" ALTER COLUMN "published_at" SET DEFAULT now();--> statement-breakpoint
ALTER TABLE "jobs" ALTER COLUMN "published_at" SET NOT NULL;