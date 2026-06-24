import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowRightIcon,
  EyeIcon,
  RocketIcon,
  SparklesIcon,
  UsersIcon,
} from "lucide-react";
import Link from "next/link";
import StatsCard from "./stats-card";

const LiveBadge = () => {
  return (
    <Badge
      variant="outline"
      className="mb-8 px-4 py-2 text-sm backdrop-blur-sm flex items-center gap-2"
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-500 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-pink-500" />
      </span>

      <span className="text-muted-foreground">
        Every Life Has a Story Worth Telling.
      </span>
    </Badge>
  );
};

const statsData = [
  {
    icon: RocketIcon,
    value: "1k+",
    label: "Verses Shared",
    hasBorder: false,
  },

  {
    icon: UsersIcon,
    value: "500+",
    label: "Active Users",
    hasBorder: true,
  },

  {
    icon: EyeIcon,
    value: "10k+",
    label: "Monthly visitors",
    hasBorder: false,
  },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-background via-background to-muted/20">
      <div className="wrapper">
        <div className="flex flex-col items-center justify-center text-center lg:py-24 py-12">
          <LiveBadge />

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-5 max-w-5xl">
            You Have To UnderStand That You Must Write Your Own Story.
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
            MyVerse is your personal space to write thoughts, tell stories, log
            your days, and express what words cam barely hold. No filters. No
            judgement. Just you
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16 ">
            <Button asChild size="lg" className="text-base px-8 shadow-lg">
              <Link href="/submit">
                <SparklesIcon className="size-5" /> Begin Your Verse{" "}
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              className="text-base px-8 shadow-lg"
              variant="secondary"
            >
              <Link href="/explore">
                {" "}
                <ArrowRightIcon />
                Read Other&apos;s Verse
              </Link>
            </Button>
          </div>

          <div className="grid grid-col01 sm:grid-cols-3 gap-8 sm:gap-12 mx-w-2xl w-full">
            {statsData.map((stat) => (
              <StatsCard key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
