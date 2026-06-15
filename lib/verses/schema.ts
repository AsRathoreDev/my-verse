import { z } from "zod";

export const VerseTypeEnum = {
  thought: "thought",
  feeling: "feeling",
  story: "story",
  dailylog: "dailylog",
} as const;

export const VerseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title kam se kam 3 characters ka hona chahiye")
    .max(150, "Title 150 characters se zyada nahi"),
  content: z
    .string()
    .trim()
    .min(10, "Content kam se kam 10 characters ka hona chahiye"),
  type: z.enum(Object.values(VerseTypeEnum) as [string, ...string[]]).catch(() => "thought"),
  tags: z
    .string()
    .optional()
    .transform((val) =>
      val
        ? val
            .split(",")
            .map((t) => t.trim().toLowerCase())
            .filter(Boolean)
        : []
    ),
});

export type VerseInput = z.infer<typeof VerseSchema>;

export const verseTypeOptions = [
  { value: "thought", label: "💭 Thought" },
  { value: "feeling", label: "🫀 Feeling" },
  { value: "story", label: "📖 Story" },
  { value: "dailylog", label: "🗓️ Daily Log" },
];