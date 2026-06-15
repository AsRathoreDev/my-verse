CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"clerk_id" varchar(255) NOT NULL,
	"name" varchar(120),
	"username" varchar(80),
	"email" varchar(255),
	"image_url" text,
	"created_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "verses" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar(150) NOT NULL,
	"content" text NOT NULL,
	"type" varchar(20) DEFAULT 'thought' NOT NULL,
	"tags" json,
	"vote_count" integer DEFAULT 0 NOT NULL,
	"is_published" boolean DEFAULT true NOT NULL,
	"author_id" varchar(255) NOT NULL,
	"author_name" varchar(120),
	"author_username" varchar(80),
	"author_image" text,
	"slug" varchar(180) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "votes" (
	"id" serial PRIMARY KEY NOT NULL,
	"verse_id" integer NOT NULL,
	"user_id" varchar(255) NOT NULL,
	"value" integer DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
CREATE UNIQUE INDEX "users_clerk_id_idx" ON "users" USING btree ("clerk_id");--> statement-breakpoint
CREATE UNIQUE INDEX "users_username_idx" ON "users" USING btree ("username");--> statement-breakpoint
CREATE UNIQUE INDEX "verses_slug_idx" ON "verses" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "verses_type_idx" ON "verses" USING btree ("type");--> statement-breakpoint
CREATE INDEX "verses_author_idx" ON "verses" USING btree ("author_id");--> statement-breakpoint
CREATE INDEX "verses_created_at_idx" ON "verses" USING btree ("created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "votes_unique_idx" ON "votes" USING btree ("verse_id","user_id");--> statement-breakpoint
CREATE INDEX "votes_verse_idx" ON "votes" USING btree ("verse_id");--> statement-breakpoint
CREATE INDEX "votes_user_idx" ON "votes" USING btree ("user_id");