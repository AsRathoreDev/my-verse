import { getVersesByUsername, getUserStats } from "@/lib/verses/verse-select";
import VerseCard from "@/components/verses/verse-card";
import { Badge } from "@/components/ui/badge";
import {
  FileTextIcon,
  ArrowUpIcon,
  NotebookPenIcon,
  HeartIcon,
  BookOpenIcon,
  CalendarIcon,
} from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";

interface ProfilePageProps {
  params: Promise<{ username: string }>;
}

const typeIcons = {
  thought: NotebookPenIcon,
  feeling: HeartIcon,
  story: BookOpenIcon,
  dailylog: CalendarIcon,
};

export async function generateMetadata({
  params,
}: ProfilePageProps): Promise<Metadata> {
  const { username } = await params;

  return {
    title: `@${username}`,
    description: `Read verses written by @${username} on MyVerse — thoughts, feelings, stories and daily logs.`,
    openGraph: {
      title: `@${username} on MyVerse`,
      description: `Read verses written by @${username} on MyVerse.`,
    },
  };
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { username } = await params;

  const [userVerses, stats] = await Promise.all([
    getVersesByUsername(username),
    getUserStats(username),
  ]);

  if (userVerses.length === 0) notFound();

  return (
    <section className="py-12 bg-muted/20 min-h-[calc(100vh-4rem)]">
      <div className="wrapper max-w-4xl mx-auto">

        {/* Profile Header */}
        <div className="bg-background rounded-xl border p-6 mb-8">
          <div className="flex items-center gap-4">

            {/* Avatar */}
            <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary shrink-0 overflow-hidden">
              {stats.authorImage ? (
                <Image
                  src={stats.authorImage}
                  alt={username}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              ) : (
                stats.authorName.charAt(0).toUpperCase()
              )}
            </div>

            <div className="flex-1">
              <h1 className="text-2xl font-bold">{stats.authorName}</h1>
              <p className="text-muted-foreground">@{username}</p>
            </div>
          </div>

          {/* Stats Row */}
          <div className="flex items-center gap-6 mt-6 pt-6 border-t flex-wrap">
            <div className="flex items-center gap-2">
              <FileTextIcon className="size-4 text-muted-foreground" />
              <span className="font-semibold">{stats.totalVerses}</span>
              <span className="text-sm text-muted-foreground">Verses</span>
            </div>

            <div className="flex items-center gap-2">
              <ArrowUpIcon className="size-4 text-muted-foreground" />
              <span className="font-semibold">{stats.totalVotes}</span>
              <span className="text-sm text-muted-foreground">Total Votes</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {Object.entries(stats.typeCounts).map(([type, count]) => {
                const Icon =
                  typeIcons[type as keyof typeof typeIcons] ?? FileTextIcon;
                return (
                  <Badge key={type} variant="secondary" className="gap-1">
                    <Icon className="size-3" />
                    {count} {type}
                  </Badge>
                );
              })}
            </div>
          </div>
        </div>

        {/* Verses Grid */}
        <h2 className="text-lg font-semibold mb-4">
          Verses by @{username}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {userVerses.map((verse) => (
            <VerseCard key={verse.id} verse={verse} />
          ))}
        </div>

      </div>
    </section>
  );
}