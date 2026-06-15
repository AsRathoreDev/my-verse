import SectionHeader from "@/components/common/section-header";
import VerseCard from "@/components/verses/verse-card";
import VerseFilters from "@/components/verses/verse-filters";
import Pagination from "@/components/common/pagination";
import { getAllVerses } from "@/lib/verses/verse-select";
import { CompassIcon, FileQuestionIcon } from "lucide-react";
import EmptyState from "@/components/common/empty-state";
import { SearchXIcon } from "lucide-react";
import { Metadata } from "next";

interface ExplorePageProps {
  searchParams: Promise<{
    type?: string;
    search?: string;
    sort?: string;
    page?: string;
  }>;
}

export const metadata: Metadata = {
  title: "Explore Verses",
  description: "Discover thoughts, feelings, stories and daily logs from the MyVerse community.",
  openGraph: {
    title: "Explore Verses | MyVerse",
    description: "Discover thoughts, feelings, stories and daily logs from the MyVerse community.",
  },
};
export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const params = await searchParams;

  const { verses, totalCount, totalPages, currentPage } = await getAllVerses({
    type: params.type,
    search: params.search,
    sort: (params.sort as "newest" | "popular") || "newest",
    page: params.page ? parseInt(params.page) : 1,
    pageSize: 12,
  });

  return (
    <section className="py-12 bg-muted/20 min-h-[calc(100vh-4rem)]">
      <div className="wrapper">
        <SectionHeader
          title="Explore Verses"
          icon={CompassIcon}
          description={`${totalCount} verses shared by the MyVerse community.`}
        />

        <div className="mt-8">
          <VerseFilters />

          {verses.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {verses.map((verse) => (
                  <VerseCard key={verse.id} verse={verse} />
                ))}
              </div>
              <Pagination currentPage={currentPage} totalPages={totalPages} />
            </>
          ) : (
            <EmptyState
              icon={SearchXIcon}
              title="No verses found"
              description="Try adjusting your filters or search terms. Or be the first to write something in this category."
              actionLabel="Write a Verse"
              actionHref="/submit"
            />
          )}
        </div>
      </div>
    </section>
  );
}
