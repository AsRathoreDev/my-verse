import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function VerseCardSkeleton() {
  return (
    <Card className="min-h-[180px]">
      <CardHeader>
        <div className="flex items-start gap-4">
          <div className="flex-1 min-w-0 flex flex-col gap-2">
            {/* Type badge */}
            <Skeleton className="h-5 w-20" />
            {/* Title */}
            <Skeleton className="h-6 w-3/4" />
            {/* Author */}
            <Skeleton className="h-3 w-24" />
          </div>

          {/* Vote buttons */}
          <div className="flex flex-col items-center gap-1 shrink-0">
            <Skeleton className="h-8 w-8 rounded-md" />
            <Skeleton className="h-4 w-6" />
            <Skeleton className="h-8 w-8 rounded-md" />
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-2/3" />
      </CardContent>

      <CardFooter className="flex items-center justify-between">
        <div className="flex gap-2">
          <Skeleton className="h-5 w-12" />
          <Skeleton className="h-5 w-12" />
        </div>
        <Skeleton className="h-4 w-10" />
      </CardFooter>
    </Card>
  );
}