import Link from "next/link";
import { ArrowUpRightIcon, StarIcon } from "lucide-react";
import SectionHeader from "../common/section-header";
import { Button } from "../ui/button";
import VerseCard from "../verses/verse-card";
import { getVerseShowcase } from "@/lib/verses/verse-select";
import EmptyState from "@/components/common/empty-state";
import { FeatherIcon } from "lucide-react";

export default async function VerseShowcase() {
  const verseShowcase = await getVerseShowcase();

  return (
    <section className="py-20 bg-muted/20">
      <div className="wrapper">
        {/* Header */}
        <div className="mb-10 flex items-start justify-between gap-4">
          <SectionHeader
            title="Verse Showcase"
            icon={StarIcon}
            description="Short thoughts to long stories — we have a place for all of it."
          />

          <Button
            variant="outline"
            asChild
            className="hidden sm:flex items-center gap-2 shrink-0"
          >
            <Link href="/explore">
              View All
              <ArrowUpRightIcon className="size-4" />
            </Link>
          </Button>
        </div>

        {/* Cards — data hai */}
        {verseShowcase.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
            {verseShowcase.map((verse) => (
              <VerseCard key={verse.id} verse={verse} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={FeatherIcon}
            title="No verses yet"
            description="Be the first to share your thoughts, feelings, stories or daily moments with the MyVerse community."
            actionLabel="Write the First Verse"
            actionHref="/submit"
          />
        )}

        {/* Mobile — View All button */}
        <div className="mt-8 flex justify-center sm:hidden">
          <Button variant="outline" asChild className="flex items-center gap-2">
            <Link href="/explore">
              View All Verses
              <ArrowUpRightIcon className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
