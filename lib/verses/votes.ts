"use server";

import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/db";
import { verses, votes } from "@/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";

type VoteValue = 1 | -1;

export async function castVote(verseId: number, value: VoteValue) {
  const user = await currentUser();

  if (!user) {
    return { success: false, message: "Vote karne ke liye login karo" };
  }

  // Check karo — already vote kiya hai?
  const existingVote = await db
    .select()
    .from(votes)
    .where(and(eq(votes.verseId, verseId), eq(votes.userId, user.id)))
    .limit(1);

  const existing = existingVote[0];

  try {
    if (!existing) {
      // Naya vote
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
      // Same button dobara click → vote remove karo (toggle off)
      await db
        .delete(votes)
        .where(and(eq(votes.verseId, verseId), eq(votes.userId, user.id)));

      await db
        .update(verses)
        .set({ voteCount: sql`${verses.voteCount} - ${value}` })
        .where(eq(verses.id, verseId));

    } else {
      // Vote switch — upvote → downvote ya vice versa
      await db
        .update(votes)
        .set({ value })
        .where(and(eq(votes.verseId, verseId), eq(votes.userId, user.id)));

      // Difference 2x hoga (e.g. +1 → -1 = -2 change)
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

// User ka current vote check karo (multiple verses ke liye)
export async function getUserVotes(verseIds: number[]) {
  const user = await currentUser();
  if (!user || verseIds.length === 0) return {};

  const userVotes = await db
    .select()
    .from(votes)
    .where(
      and(
        eq(votes.userId, user.id),
        sql`${votes.verseId} IN (${sql.join(verseIds, sql`, `)})`
      )
    );

  // { verseId: value } map banao
  const voteMap: Record<number, number> = {};
  userVotes.forEach((v) => {
    voteMap[v.verseId] = v.value;
  });

  return voteMap;
}