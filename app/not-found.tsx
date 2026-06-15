import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CompassIcon, HomeIcon } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-20 min-h-[calc(100vh-4rem)] flex items-center justify-center bg-muted/20">
      <div className="text-center space-y-4 max-w-sm px-4">
        <h1 className="text-6xl font-bold text-primary">404</h1>
        <div className="space-y-1.5">
          <h2 className="text-xl font-semibold">Page not found</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The page you &apos re looking for doesn &apos t exist or has been moved.
          </p>
        </div>
        <div className="flex items-center gap-2 justify-center">
          <Button asChild variant="outline">
            <Link href="/" className="gap-2">
              <HomeIcon className="size-4" />
              Home
            </Link>
          </Button>
          <Button asChild>
            <Link href="/explore" className="gap-2">
              <CompassIcon className="size-4" />
              Explore
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}