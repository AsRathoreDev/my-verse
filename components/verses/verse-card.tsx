import Link from "next/link";
import VoteButtons from "./vote-buttons";
import { auth } from "@clerk/nextjs/server";
import VerseMenu from "@/lib/verses/verse-menu";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
} from "@/components/ui/card";
import { Badge } from "../ui/badge";
import {
    ChevronUpIcon,
    ChevronDownIcon,
    StarIcon,
    NotebookPenIcon,
    HeartIcon,
    BookOpenIcon,
    CalendarIcon,
} from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { InferSelectModel } from "drizzle-orm";
import { verses } from "@/db/schema";

type Verse = InferSelectModel<typeof verses>;

// Type ke hisaab se icon aur color
const typeConfig = {
    thought: {
        label: "Thought",
        icon: NotebookPenIcon,
        className: "bg-blue-100 text-blue-700",
    },
    feeling: {
        label: "Feeling",
        icon: HeartIcon,
        className: "bg-rose-100 text-rose-700",
    },
    story: {
        label: "Story",
        icon: BookOpenIcon,
        className: "bg-amber-100 text-amber-700",
    },
    dailylog: {
        label: "Daily Log",
        icon: CalendarIcon,
        className: "bg-teal-100 text-teal-700",
    },
} as const;

export default async function VerseCard({ verse }: { verse: Verse }) {
  const { userId } = await auth();
  const isOwner = userId === verse.authorId;

    // TODO: replace with actual user vote state
    const hasVoted = false

    const config = typeConfig[verse.type as keyof typeof typeConfig] ?? typeConfig.thought
    const TypeIcon = config.icon

    return (
        <Link href={`/verse/${verse.slug}`}>
            <Card className="group hover:bg-primary-foreground/10 border-gray-200 hover:border-primary/30 transition-all min-h-[180px]">

                <CardHeader>
                    <div className="flex items-start gap-4">

                        {/* Title + Badges */}
                        <div className="flex-1 min-w-0 flex flex-col gap-2">

                            {/* Type Badge */}
                            <div className="flex items-center gap-2">
                                <Badge
                                    variant="secondary"
                                    className={cn("gap-1 text-xs font-medium", config.className)}
                                >
                                    <TypeIcon className="size-3" />
                                    {config.label}
                                </Badge>

                                {/* Popular badge — 100+ votes */}
                                {verse.voteCount > 100 && (
                                    <Badge className="gap-1 bg-primary text-primary-foreground text-xs">
                                        <StarIcon className="size-3 fill-current" />
                                        Popular
                                    </Badge>
                                )}
                            </div>

                            {/* Title */}
                            <CardTitle className="text-lg leading-snug group-hover:text-primary transition-colors">
                                {verse.title}
                            </CardTitle>

                            {/* Author */}
                            {verse.authorName && (
                                <p className="text-xs text-muted-foreground">
                                    by{" "}
                                    <span className="font-medium text-foreground">
                                        {verse.authorUsername
                                            ? `@${verse.authorUsername}`
                                            : verse.authorName}
                                    </span>
                                </p>
                            )}
                        </div>
                        {/* Owner menu */}
{isOwner && (
  <VerseMenu verseId={verse.id} slug={verse.slug} />
)}

                        {/* Vote Buttons */}
                        <VoteButtons
                            verseId={verse.id}
                            initialVoteCount={verse.voteCount}
                        />
                    </div>
                </CardHeader>

                {/* Content */}
                <CardContent>
                    <CardDescription className="line-clamp-3 text-sm leading-relaxed">
                        {verse.content}
                    </CardDescription>
                </CardContent>

                {/* Tags + Date */}
                <CardFooter className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                        {/* tags null check — schema mein json() hai */}
                        {Array.isArray(verse.tags) && verse.tags.map((tag) => (
                            <Badge variant="secondary" key={tag} className="text-xs">
                                #{tag}
                            </Badge>
                        ))}
                    </div>

                    {/* Date */}
                    {verse.createdAt && (
                        <span className="text-xs text-muted-foreground shrink-0">
                            {new Date(verse.createdAt).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                            })}
                        </span>
                    )}
                </CardFooter>

            </Card>
        </Link>
    )
}