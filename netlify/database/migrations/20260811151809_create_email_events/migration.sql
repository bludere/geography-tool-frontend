CREATE TABLE "email_events" (
	"id" serial PRIMARY KEY,
	"email" text NOT NULL,
	"created_at" timestamp DEFAULT now()
);
