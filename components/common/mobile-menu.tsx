"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  MenuIcon,
  HomeIcon,
  CompassIcon,
  SparklesIcon,
} from "lucide-react";
import {
  Show,
  SignInButton,
  SignUpButton,
} from "@clerk/nextjs";
import UserMenu from "./user-menu";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  username?: string | null;
}

const navLinks = [
  { href: "/", label: "Home", icon: HomeIcon },
  { href: "/explore", label: "Explore", icon: CompassIcon },
];

export default function MobileMenu({ username }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <MenuIcon className="size-5" />
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="w-72">
        <SheetHeader>
          <SheetTitle className="text-left">
            My<span className="text-primary">Verse</span>
          </SheetTitle>
          <SheetDescription className="text-left sr-only">
            Navigation menu
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-1 px-4 mt-4">

          {/* Nav Links */}
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
              >
                <Icon className="size-4" />
                {link.label}
              </Link>
            );
          })}

          {/* Divider */}
          <div className="h-px bg-border my-3" />

          {/* Logged In */}
          <Show when="signed-in">
            <Link
              href="/submit"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium bg-primary text-primary-foreground"
            >
              <SparklesIcon className="size-4" />
              Submit Verse
            </Link>

            {/* Avatar dropdown — Manage account / My Profile / Sign out */}
            <div className="flex items-center gap-3 px-3 py-2.5">
              <UserMenu username={username} />
              <span className="text-sm text-muted-foreground">Account</span>
            </div>
          </Show>

          {/* Logged Out */}
          <Show when="signed-out">
            <div className="flex flex-col gap-2 px-1">
              <SignInButton>
                <Button variant="outline" className="w-full">
                  Sign In
                </Button>
              </SignInButton>
              <SignUpButton>
                <Button className="w-full">Sign Up</Button>
              </SignUpButton>
            </div>
          </Show>

        </div>
      </SheetContent>
    </Sheet>
  );
}