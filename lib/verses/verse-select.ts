import { db } from "@/db";
import { verses } from "@/db/schema";
import { desc, eq, and, ilike, or, SQL } from "drizzle-orm";

export async function getVerseShowcase() {
  const result = await db
    .select()
    .from(verses)
    .where(eq(verses.isPublished, true))
    .orderBy(desc(verses.voteCount))
    .limit(4);

  return result;
}

export async function getVerseBySlug(slug: string) {
  const result = await db
    .select()
    .from(verses)
    .where(eq(verses.slug, slug))
    .limit(1);

  return result[0] ?? null;
}

interface GetAllVersesParams {
  type?: string;
  search?: string;
  sort?: "newest" | "popular";
  page?: number;
  pageSize?: number;
}

export async function getAllVerses({
  type,
  search,
  sort = "newest",
  page = 1,
  pageSize = 12,
}: GetAllVersesParams = {}) {
  const conditions: (SQL | undefined)[] = [eq(verses.isPublished, true)];

  if (type && type !== "all") {
    conditions.push(eq(verses.type, type));
  }

  if (search && search.trim()) {
    conditions.push(
      or(
        ilike(verses.title, `%${search}%`),
        ilike(verses.content, `%${search}%`)
      )
    );
  }

  const whereClause = and(...conditions);
  const orderBy =
    sort === "popular" ? desc(verses.voteCount) : desc(verses.createdAt);
  const offset = (page - 1) * pageSize;

  const [result, allMatching] = await Promise.all([
    db
      .select()
      .from(verses)
      .where(whereClause)
      .orderBy(orderBy)
      .limit(pageSize)
      .offset(offset),
    db
      .select({ id: verses.id })
      .from(verses)
      .where(whereClause),
  ]);

  const totalCount = allMatching.length;

  return {
    verses: result,
    totalCount,
    totalPages: Math.ceil(totalCount / pageSize),
    currentPage: page,
  };
}

export async function getVersesByUsername(username: string) {
  const result = await db
    .select()
    .from(verses)
    .where(
      and(eq(verses.authorUsername, username), eq(verses.isPublished, true))
    )
    .orderBy(desc(verses.createdAt));

  return result;
}

export async function getUserStats(username: string) {
  const userVerses = await db
    .select()
    .from(verses)
    .where(
      and(eq(verses.authorUsername, username), eq(verses.isPublished, true))
    );

  const totalVerses = userVerses.length;
  const totalVotes = userVerses.reduce((sum, v) => sum + v.voteCount, 0);

  const typeCounts: Record<string, number> = {};
  userVerses.forEach((v) => {
    typeCounts[v.type] = (typeCounts[v.type] || 0) + 1;
  });

  return {
    totalVerses,
    totalVotes,
    typeCounts,
    authorName: userVerses[0]?.authorName ?? username,
    authorImage: userVerses[0]?.authorImage ?? null,
  };
}