"use server";

import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/db";
import { verses, votes } from "@/db/schema";
import { eq, and, sql, inArray } from "drizzle-orm";
import { revalidatePath } from "next/cache";

type VoteValue = 1 | -1;

export async function castVote(verseId: number, value: VoteValue) {
  const user = await currentUser();

  if (!user) {
    return { success: false, message: "Vote karne ke liye login karo" };
  }

  const existingVote = await db
    .select()
    .from(votes)
    .where(and(eq(votes.verseId, verseId), eq(votes.userId, user.id)))
    .limit(1);

  const existing = existingVote[0];

  try {
    if (!existing) {
      await db.insert(votes).values({
        verseId,
        userId: user.id,
        value,
      });

      await db
        .update(verses)
        .set({ voteCount: sql`${verses.voteCount} + ${value}` })
        .where(eq(verses.id, verseId));

    } else if (existing.value === value) {
      await db
        .delete(votes)
        .where(and(eq(votes.verseId, verseId), eq(votes.userId, user.id)));

      await db
        .update(verses)
        .set({ voteCount: sql`${verses.voteCount} - ${value}` })
        .where(eq(verses.id, verseId));

    } else {
      await db
        .update(votes)
        .set({ value })
        .where(and(eq(votes.verseId, verseId), eq(votes.userId, user.id)));

      const diff = value - existing.value;
      await db
        .update(verses)
        .set({ voteCount: sql`${verses.voteCount} + ${diff}` })
        .where(eq(verses.id, verseId));
    }

    revalidatePath("/explore");
    revalidatePath("/");

    return { success: true };
  } catch (error) {
    console.error("Vote error:", error);
    return { success: false, message: "Vote save nahi hua" };
  }
}

export async function getUserVotes(verseIds: number[]) {
  const user = await currentUser();
  if (!user || verseIds.length === 0) return {};

  const userVotes = await db
    .select()
    .from(votes)
    .where(
      and(
        eq(votes.userId, user.id),
        inArray(votes.verseId, verseIds)
      )
    );

  const voteMap: Record<number, number> = {};
  userVotes.forEach((v) => {
    voteMap[v.verseId] = v.value;
  });

  return voteMap;
}