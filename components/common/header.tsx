import Link from "next/link";
import Image from "next/image";
import { CompassIcon, HomeIcon, SparklesIcon } from "lucide-react";
import { Button } from "../ui/button";
import { currentUser } from "@clerk/nextjs/server";
import {
  Show,
  SignInButton,
  SignUpButton,
} from "@clerk/nextjs";
import UserMenu from "./user-menu";
import MobileMenu from "./mobile-menu";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <div className="size-9 rounded-xl overflow-hidden border border-gray-200 shadow-sm bg-white">
        <Image
          src="/logo.png"
          alt="MyVerse Logo"
          width={36}
          height={36}
          className="object-cover w-full h-full"
        />
      </div>
      <span className="text-xl font-bold tracking-tight">
        My<span className="text-primary">Verse</span>
      </span>
    </Link>
  );
};

export default async function Header() {
  const user = await currentUser();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <Logo />

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
            >
              <HomeIcon className="size-4" />
              <span>Home</span>
            </Link>

            <Link
              href="/explore"
              className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
            >
              <CompassIcon className="size-4" />
              <span>Explore</span>
            </Link>
          </nav>

          {/* Desktop Auth Section */}
          <div className="hidden md:flex items-center gap-2">

            <Show when="signed-out">
              <SignInButton>
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </SignInButton>

              <SignUpButton>
                <Button size="sm">Sign Up</Button>
              </SignUpButton>
            </Show>

            <Show when="signed-in">
              <Button asChild size="sm">
                <Link href="/submit" className="flex items-center gap-2">
                  <SparklesIcon className="size-4" />
                  Submit Verse
                </Link>
              </Button>

              <UserMenu username={user?.username} />
            </Show>

          </div>

          {/* Mobile Menu */}
          <MobileMenu username={user?.username} />

        </div>
      </div>
    </header>
  );
}