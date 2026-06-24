"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useTransition } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  SearchIcon,
  NotebookPenIcon,
  HeartIcon,
  BookOpenIcon,
  CalendarIcon,
  LayoutGridIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const typeFilters = [
  { value: "all", label: "All", icon: LayoutGridIcon },
  { value: "thought", label: "Thought", icon: NotebookPenIcon },
  { value: "feeling", label: "Feeling", icon: HeartIcon },
  { value: "story", label: "Story", icon: BookOpenIcon },
  { value: "dailylog", label: "Daily Log", icon: CalendarIcon },
  { value: "others", label: "Others", icon: LayoutGridIcon }
];

export default function VerseFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentType = searchParams.get("type") || "all";
  const currentSort = searchParams.get("sort") || "newest";

  function updateParams(updates: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (value && value !== "all" && value !== "") {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    // Filter change karne par page reset karo
    params.delete("page");

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  }

  function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    updateParams({ search: value });
  }

  return (
    <div className="flex flex-col gap-4 mb-8">

      {/* Search Bar */}
      <div className="relative max-w-md">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search verses..."
          defaultValue={searchParams.get("search") || ""}
          onChange={handleSearch}
          className="pl-9"
        />
      </div>

      {/* Type Filters + Sort */}
      <div className="flex items-center justify-between gap-4 flex-wrap">

        {/* Type Pills */}
        <div className="flex items-center gap-2 flex-wrap">
          {typeFilters.map((filter) => {
            const Icon = filter.icon;
            const isActive = currentType === filter.value;

            return (
              <Button
                key={filter.value}
                variant={isActive ? "default" : "outline"}
                size="sm"
                onClick={() => updateParams({ type: filter.value })}
                className={cn(
                  "gap-2 transition-all",
                  isPending && "opacity-60"
                )}
              >
                <Icon className="size-4" />
                {filter.label}
              </Button>
            );
          })}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <Button
            variant={currentSort === "newest" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => updateParams({ sort: "newest" })}
          >
            Newest
          </Button>
          <Button
            variant={currentSort === "popular" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => updateParams({ sort: "popular" })}
          >
            Popular
          </Button>
        </div>

      </div>
    </div>
  );
}