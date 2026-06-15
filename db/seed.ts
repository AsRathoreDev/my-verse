import "dotenv/config";
import { drizzle } from "drizzle-orm/neon-http";
import { verses, votes, users } from "./schema";
import { allVerses } from "./data";

const db = drizzle(process.env.DATABASE_URL!);

async function main() {
  console.log("🌱 Seeding MyVerse database...");

  // Clear existing data — order matters (votes pehle, phir verses, phir users)
  await db.delete(votes);
  console.log("✅ Cleared votes");

  await db.delete(verses);
  console.log("✅ Cleared verses");

  await db.delete(users);
  console.log("✅ Cleared users");

  // Seed verses
  for (const verse of allVerses) {
    await db.insert(verses).values({
      title: verse.title,
      content: verse.content,
      type: verse.type,
      tags: verse.tags,
      voteCount: verse.voteCount,
      isPublished: verse.isPublished,
      authorId: verse.authorId,
      authorName: verse.authorName,
      authorUsername: verse.authorUsername,
      authorImage: verse.authorImage,
      slug: verse.slug,
      createdAt: verse.createdAt,
      updatedAt: verse.createdAt,
    });

    console.log(`✅ Added verse: "${verse.title}" (${verse.type}) — ${verse.voteCount} votes`);
  }

  // Verify
  const insertedVerses = await db.select().from(verses);
  console.log(`\n🎉 Successfully seeded ${insertedVerses.length} verses!`);

  console.log("\n📖 Verses in database:");
  insertedVerses.forEach((verse) => {
    console.log(
      `  - [${verse.type.toUpperCase()}] ${verse.title} — ${verse.voteCount} votes`
    );
  });
}

main()
  .catch((error) => {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  })
  .finally(() => {
    console.log("\n✨ MyVerse seeding complete!");
    process.exit(0);
  });