"use server";

import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/db";
import { verses, votes } from "@/db/schema";
import { VerseSchema } from "./schema";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";

export type ActionState = {
  success: boolean;
  errors: Record<string, string[]>;
  message?: string;
};

export async function createVerse(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const user = await currentUser();
  if (!user) {
    return {
      success: false,
      errors: {},
      message: "Verse submit karne ke liye login karo",
    };
  }

  const rawData = {
    title: formData.get("title"),
    content: formData.get("content"),
    type: formData.get("type"),
    tags: formData.get("tags"),
  };

  const result = VerseSchema.safeParse(rawData);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const { title, content, type, tags } = result.data;

  const slug =
    title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-") +
    "-" +
    Date.now().toString(36);

  try {
    await db.insert(verses).values({
      title,
      content,
      type,
      tags,
      slug,
      authorId: user.id,
      authorName: user.fullName ?? user.username ?? "Anonymous",
      authorUsername: user.username ?? null,
      authorImage: user.imageUrl ?? null,
    });
  } catch (error) {
    console.error("Error creating verse:", error);
    return {
      success: false,
      errors: {},
      message: "Kuch gadbad hui — dobara try karo",
    };
  }

  revalidatePath("/explore");
  redirect(`/verse/${slug}`);
}

export async function updateVerse(
  verseId: number,
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const user = await currentUser();
  if (!user) {
    return { success: false, errors: {}, message: "Login karo pehle" };
  }

  const existing = await db
    .select()
    .from(verses)
    .where(eq(verses.id, verseId))
    .limit(1);

  if (!existing[0]) {
    return { success: false, errors: {}, message: "Verse not found" };
  }

  if (existing[0].authorId !== user.id) {
    return {
      success: false,
      errors: {},
      message: "Yeh tumhara verse nahi hai",
    };
  }

  const rawData = {
    title: formData.get("title"),
    content: formData.get("content"),
    type: formData.get("type"),
    tags: formData.get("tags"),
  };

  const result = VerseSchema.safeParse(rawData);
  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const { title, content, type, tags } = result.data;

  try {
    await db
      .update(verses)
      .set({
        title,
        content,
        type,
        tags,
        updatedAt: new Date(),
      })
      .where(eq(verses.id, verseId));
  } catch (error) {
    console.error("Error updating verse:", error);
    return { success: false, errors: {}, message: "Update nahi hua" };
  }

  revalidatePath("/explore");
  revalidatePath(`/verse/${existing[0].slug}`);
  redirect(`/verse/${existing[0].slug}`);
}

export async function deleteVerse(verseId: number) {
  const user = await currentUser();
  if (!user) {
    return { success: false, message: "Login karo pehle" };
  }

  const existing = await db
    .select()
    .from(verses)
    .where(eq(verses.id, verseId))
    .limit(1);

  if (!existing[0]) {
    return { success: false, message: "Verse not found" };
  }

  if (existing[0].authorId !== user.id) {
    return { success: false, message: "Yeh tumhara verse nahi hai" };
  }

  try {
    await db.delete(votes).where(eq(votes.verseId, verseId));
    await db.delete(verses).where(eq(verses.id, verseId));
  } catch (error) {
    console.error("Error deleting verse:", error);
    return { success: false, message: "Delete nahi hua" };
  }

  revalidatePath("/explore");
  revalidatePath("/");

  return { success: true };
}