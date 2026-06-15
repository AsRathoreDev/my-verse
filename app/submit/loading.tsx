import { Skeleton } from "@/components/ui/skeleton";

export default function SubmitLoading() {
  return (
    <section className="py-20 bg-muted/20 min-h-[calc(100vh-4rem)]">
      <div className="wrapper">

        <div className="flex items-center gap-3 mb-2">
          <Skeleton className="h-8 w-8 rounded-md" />
          <Skeleton className="h-8 w-48" />
        </div>
        <Skeleton className="h-4 w-80 mb-10" />

        <div className="max-w-2xl mx-auto space-y-6">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>

      </div>
    </section>
  );
}