import { getVerseBySlug } from "@/lib/verses/verse-select";
import { notFound } from "next/navigation";
import {
  CalendarIcon,
  NotebookPenIcon,
  HeartIcon,
  BookOpenIcon,
  HelpCircleIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Metadata } from "next";
import VoteButtons from "@/components/verses/vote-buttons";
import { getUserVotes } from "@/lib/verses/votes";
import { auth } from "@clerk/nextjs/server";
import VerseMenu from "@/components/verses/verse-menu";

const typeConfig = {
  thought: { label: "Thought", icon: NotebookPenIcon, className: "bg-blue-100 text-blue-700" },
  feeling: { label: "Feeling", icon: HeartIcon, className: "bg-rose-100 text-rose-700" },
  story: { label: "Story", icon: BookOpenIcon, className: "bg-amber-100 text-amber-700" },
  dailylog: { label: "Daily Log", icon: CalendarIcon, className: "bg-teal-100 text-teal-700" },
  Others: { label: "Other", icon: HelpCircleIcon, className: "bg-teal-100 text-teal-700" },
} as const;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const verse = await getVerseBySlug(slug);

  if (!verse) return { title: "Verse not found" };

  const description = verse.content.slice(0, 160);

  return {
    title: verse.title,
    description,
    openGraph: {
      title: verse.title,
      description,
      type: "article",
      publishedTime: verse.createdAt?.toISOString(),
      authors: verse.authorName ? [verse.authorName] : undefined,
    },
    twitter: {
      card: "summary",
      title: verse.title,
      description,
    },
  };
}

export default async function VersePage({ params }: PageProps) {
  const { slug } = await params;
  const [verse, { userId }] = await Promise.all([
    getVerseBySlug(slug),
    auth(),
  ]);

  if (!verse) notFound();

  const config = typeConfig[verse.type as keyof typeof typeConfig] ?? typeConfig.thought;
  const TypeIcon = config.icon;
  const isOwner = userId === verse.authorId;
  const userVotes = await getUserVotes([verse.id]);

  return (
    <section className="py-12 bg-muted/20 min-h-[calc(100vh-4rem)]">
      <div className="wrapper max-w-2xl mx-auto">

        {/* Type Badge + Owner Menu */}
        <div className="flex items-center justify-between mb-4">
          <Badge
            variant="secondary"
            className={`gap-1 ${config.className}`}
          >
            <TypeIcon className="size-3" />
            {config.label}
          </Badge>

          {isOwner && (
            <VerseMenu verseId={verse.id} slug={verse.slug} />
          )}
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold tracking-tight mb-3">
          {verse.title}
        </h1>

        {/* Author + Date */}
        <div className="flex items-center gap-3 text-sm text-muted-foreground mb-6">
          {verse.authorName && (
            <span>
              by{" "}
              <span className="font-medium text-foreground">
                {verse.authorUsername
                  ? `@${verse.authorUsername}`
                  : verse.authorName}
              </span>
            </span>
          )}
          {verse.createdAt && (
            <span className="flex items-center gap-1">
              <CalendarIcon className="size-3" />
              {new Date(verse.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="bg-background rounded-xl border p-6 mb-6">
          <p className="text-base leading-relaxed whitespace-pre-line">
            {verse.content}
          </p>
        </div>

        {/* Tags */}
        {Array.isArray(verse.tags) && verse.tags.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap mb-6">
            {verse.tags.map((tag) => (
              <Badge variant="secondary" key={tag}>
                #{tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Votes */}
        <VoteButtons
          verseId={verse.id}
          initialVoteCount={verse.voteCount}
          initialUserVote={userVotes[verse.id]}
        />

      </div>
    </section>
  );
}