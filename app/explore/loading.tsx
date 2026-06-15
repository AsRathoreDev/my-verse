import VerseCardSkeleton from "@/components/verses/verse-card-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function ExploreLoading() {
  return (
    <section className="py-12 bg-muted/20 min-h-[calc(100vh-4rem)]">
      <div className="wrapper">

        {/* Header skeleton */}
        <div className="flex items-center gap-3 mb-2">
          <Skeleton className="h-8 w-8 rounded-md" />
          <Skeleton className="h-8 w-48" />
        </div>
        <Skeleton className="h-4 w-72 mb-8" />

        {/* Filters skeleton */}
        <div className="flex flex-col gap-4 mb-8">
          <Skeleton className="h-10 w-full max-w-md" />
          <div className="flex items-center gap-2 flex-wrap">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-9 w-24" />
            ))}
          </div>
        </div>

        {/* Cards grid skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <VerseCardSkeleton key={i} />
          ))}
        </div>

      </div>
    </section>
  );
}