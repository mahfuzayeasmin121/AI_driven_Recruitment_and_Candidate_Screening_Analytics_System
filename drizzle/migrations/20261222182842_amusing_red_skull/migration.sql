CREATE TABLE "sandbox_payments" (
	"id" varchar(30) PRIMARY KEY,
	"recruiter_id" integer NOT NULL,
	"amount_bdt" integer NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"validation_id" text UNIQUE,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "sandbox_payments" ADD CONSTRAINT "sandbox_payments_recruiter_id_users_id_fkey" FOREIGN KEY ("recruiter_id") REFERENCES "users"("id") ON DELETE CASCADE;