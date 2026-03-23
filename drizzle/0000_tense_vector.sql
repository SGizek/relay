CREATE TABLE "packages" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"version" text NOT NULL,
	"source" text NOT NULL,
	"repo" text NOT NULL,
	"file" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
