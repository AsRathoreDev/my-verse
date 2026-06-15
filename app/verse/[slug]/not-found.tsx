import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileQuestionIcon } from "lucide-react";

export default function VerseNotFound() {
  return (
    <section className="py-20 min-h-[calc(100vh-4rem)] flex items-center justify-center bg-muted/20">
      <div className="text-center space-y-4 max-w-sm px-4">
        <div className="size-16 rounded-2xl bg-muted flex items-center justify-center mx-auto">
          <FileQuestionIcon className="size-8 text-muted-foreground" />
        </div>
        <div className="space-y-1.5">
          <h1 className="text-xl font-semibold">Verse not found</h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            This verse doesn &apost exist or may have been removed by its author.
          </p>
        </div>
        <Button asChild>
          <Link href="/explore">Explore Other Verses</Link>
        </Button>
      </div>
    </section>
  );
}