import VerseCardSkeleton from "@/components/verses/verse-card-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProfileLoading() {
  return (
    <section className="py-12 bg-muted/20 min-h-[calc(100vh-4rem)]">
      <div className="wrapper max-w-4xl mx-auto">

        {/* Profile header skeleton */}
        <div className="bg-background rounded-xl border p-6 mb-8">
          <div className="flex items-center gap-4">
            <Skeleton className="size-16 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-4 w-28" />
            </div>
          </div>

          <div className="flex items-center gap-6 mt-6 pt-6 border-t">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-5 w-28" />
            <Skeleton className="h-5 w-16" />
            <Skeleton className="h-5 w-16" />
          </div>
        </div>

        {/* Section title */}
        <Skeleton className="h-6 w-48 mb-4" />

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <VerseCardSkeleton key={i} />
          ))}
        </div>

      </div>
    </section>
  );
}