"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { ChevronUpIcon, ChevronDownIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { castVote } from "@/lib/verses/votes";
import { useUser, useClerk } from "@clerk/nextjs";

interface VoteButtonsProps {
  verseId: number;
  initialVoteCount: number;
  initialUserVote?: number; // 1, -1, ya undefined
  size?: "sm" | "default";
}

export default function VoteButtons({
  verseId,
  initialVoteCount,
  initialUserVote,
  size = "default",
}: VoteButtonsProps) {
  const { isSignedIn } = useUser();
  const { openSignIn } = useClerk();
  const [isPending, startTransition] = useTransition();

  const [voteCount, setVoteCount] = useState(initialVoteCount);
  const [userVote, setUserVote] = useState<number | undefined>(initialUserVote);

  function handleVote(value: 1 | -1) {
    if (!isSignedIn) {
      openSignIn();
      return;
    }

    // Optimistic UI update
    let newCount = voteCount;
    let newUserVote: number | undefined = value;

    if (userVote === value) {
      // Toggle off
      newCount -= value;
      newUserVote = undefined;
    } else if (userVote === undefined) {
      // Naya vote
      newCount += value;
    } else {
      // Switch vote (e.g. -1 → +1 = +2 change)
      newCount += value - userVote;
    }

    setVoteCount(newCount);
    setUserVote(newUserVote);

    startTransition(async () => {
      const result = await castVote(verseId, value);
      if (!result.success) {
        // Revert on error
        setVoteCount(initialVoteCount);
        setUserVote(initialUserVote);
      }
    });
  }

  const btnSize = size === "sm" ? "h-7 w-7" : "h-8 w-8";
  const iconSize = size === "sm" ? "size-4" : "size-5";

  return (
    <div className="flex flex-col items-center gap-1 shrink-0">
      <Button
        variant="ghost"
        size="icon"
        disabled={isPending}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleVote(1);
        }}
        className={cn(
          btnSize,
          "text-primary",
          userVote === 1
            ? "bg-primary/10 hover:bg-primary/20"
            : "hover:bg-primary/10"
        )}
      >
        <ChevronUpIcon className={iconSize} />
      </Button>

      <span className="text-sm font-semibold text-foreground tabular-nums">
        {voteCount}
      </span>

      <Button
        variant="ghost"
        size="icon"
        disabled={isPending}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleVote(-1);
        }}
        className={cn(
          btnSize,
          userVote === -1
            ? "bg-destructive/10 text-destructive hover:bg-destructive/20"
            : "text-muted-foreground hover:text-destructive"
        )}
      >
        <ChevronDownIcon className={iconSize} />
      </Button>
    </div>
  );
}