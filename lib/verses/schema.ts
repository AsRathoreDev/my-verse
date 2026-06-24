import { z } from "zod";

export const VerseTypeEnum = ["thought", "feeling", "story", "dailylog"] as const;
export type VerseType = typeof VerseTypeEnum[number];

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
  type: z
    .string()
    .refine((val) => VerseTypeEnum.includes(val as VerseType), {
      message: "Ek valid format chuno",
    })
    .default("thought"),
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
  { value: "others", label: "✨ Others" }
];