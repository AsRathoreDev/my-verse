import {
  pgTable,
  serial,
  text,
  varchar,
  integer,
  timestamp,
  json,
  uniqueIndex,
  index,
  boolean,
} from "drizzle-orm/pg-core";

// ============= USERS =============
export const users = pgTable(
  "users",
  {
    id: serial("id").primaryKey(),
    clerkId: varchar("clerk_id", { length: 255 }).notNull(),
    name: varchar("name", { length: 120 }),
    username: varchar("username", { length: 80 }),
    email: varchar("email", { length: 255 }),
    imageUrl: text("image_url"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    clerkIdIdx: uniqueIndex("users_clerk_id_idx").on(table.clerkId),
    usernameIdx: uniqueIndex("users_username_idx").on(table.username),
  })
);

// ============= VERSES =============
export const verses = pgTable(
  "verses",
  {
    id: serial("id").primaryKey(),

    // Core content
    title: varchar("title", { length: 150 }).notNull(),
    content: text("content").notNull(),

    // Format type
    type: varchar("type", { length: 20 }).notNull().default("thought"),
    // thought | feeling | story | dailylog
    
    // Tags
    tags: json("tags").$type<string[]>(),

    // Voting
    voteCount: integer("vote_count").notNull().default(0),

    // Visibility
    isPublished: boolean("is_published").notNull().default(true),

    // Author info
    authorId: varchar("author_id", { length: 255 }).notNull(), // Clerk user ID
    authorName: varchar("author_name", { length: 120 }),
    authorUsername: varchar("author_username", { length: 80 }),
    authorImage: text("author_image"),

    // Metadata
    slug: varchar("slug", { length: 180 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    slugIdx: uniqueIndex("verses_slug_idx").on(table.slug),
    typeIdx: index("verses_type_idx").on(table.type),
    authorIdx: index("verses_author_idx").on(table.authorId),
    createdAtIdx: index("verses_created_at_idx").on(table.createdAt),
    // schema.ts — verses table mein add karo
isPublished: boolean("is_published").notNull().default(true),
status: varchar("status", { length: 20 }).notNull().default("published"),
// published | draft | flagged
  })

  
);



// ============= VOTES =============
export const votes = pgTable(
  "votes",
  {
    id: serial("id").primaryKey(),
    verseId: integer("verse_id").notNull(),
    userId: varchar("user_id", { length: 255 }).notNull(), // Clerk user ID
    value: integer("value").notNull().default(1), // 1 = upvote, -1 = downvote
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    // Ek user ek verse par sirf ek baar vote kar sake
    uniqueVoteIdx: uniqueIndex("votes_unique_idx").on(
      table.verseId,
      table.userId
    ),
    verseIdx: index("votes_verse_idx").on(table.verseId),
    userIdx: index("votes_user_idx").on(table.userId),
  })
);