import { Skeleton } from "@/components/ui/skeleton";

export default function VerseLoading() {
  return (
    <section className="py-12 bg-muted/20 min-h-[calc(100vh-4rem)]">
      <div className="wrapper max-w-2xl mx-auto">

        {/* Type badge */}
        <Skeleton className="h-6 w-24 mb-4" />

        {/* Title */}
        <Skeleton className="h-9 w-full mb-2" />
        <Skeleton className="h-9 w-2/3 mb-3" />

        {/* Author + date */}
        <Skeleton className="h-4 w-48 mb-6" />

        {/* Content box */}
        <div className="bg-background rounded-xl border p-6 mb-6 space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>

        {/* Tags */}
        <div className="flex gap-2 mb-6">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-16" />
        </div>

        {/* Votes */}
        <div className="flex items-center gap-3">
          <Skeleton className="h-9 w-9 rounded-md" />
          <Skeleton className="h-6 w-10" />
          <Skeleton className="h-9 w-9 rounded-md" />
        </div>

      </div>
    </section>
  );
}