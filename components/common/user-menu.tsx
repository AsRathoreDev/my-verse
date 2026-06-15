"use client";

import { UserButton } from "@clerk/nextjs";
import { UserIcon } from "lucide-react";

export default function UserMenu({ username }: { username?: string | null }) {
  return (
    <UserButton>
      {username && (
        <UserButton.MenuItems>
            {username && (
          <UserButton.Link
            label="My Profile"
            labelIcon={<UserIcon className="size-4" />}
            href={`/profile/${username}`}
          />
            )}
        </UserButton.MenuItems>
      )}

    </UserButton>
  );
}