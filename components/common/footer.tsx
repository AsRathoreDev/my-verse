import Link from "next/link";
import Image from "next/image";
import { HeartIcon } from "lucide-react";
import { currentUser } from "@clerk/nextjs/server";
import { SignInButton, SignUpButton } from "@clerk/nextjs";

export default async function Footer() {
  const user = await currentUser();

  return (
    <footer className="border-t bg-background">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="size-8 rounded-xl overflow-hidden border border-gray-200 bg-white">
                <Image
                  src="/mv-logo.png"
                  alt="MyVerse Logo"
                  width={32}
                  height={32}
                  className="object-cover w-full h-full"
                />
              </div>
              <span className="text-lg font-bold tracking-tight">
                My<span className="text-primary">Verse</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              A safe space for your thoughts, feelings, stories and daily life.
              No filters. No judgement. Just real people, real words.
            </p>
            <p className="text-xs text-muted-foreground">
              Made by AsRathore with{" "}
              <HeartIcon className="size-3 inline text-primary fill-primary" />{" "}
              for overthinkers & storytellers.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-foreground">Explore</h4>
            <div className="flex flex-col gap-2">
              <Link
                href="/explore"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                All Verses
              </Link>
              <Link
                href="/explore?type=thought"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Thoughts
              </Link>
              <Link
                href="/explore?type=feeling"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Feelings
              </Link>
              <Link
                href="/explore?type=story"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Stories
              </Link>
              <Link
                href="/explore?type=dailylog"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Daily Logs
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-foreground">Account</h4>
            <div className="flex flex-col gap-2">
              {!user ? (
                <>
                  {/* SignInButton/SignUpButton — modal mode mein khulega */}
                  <SignInButton mode="modal">
                    <button className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left">
                      Sign In
                    </button>
                  </SignInButton>

                  <SignUpButton mode="modal">
                    <button className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left">
                      Create Account
                    </button>
                  </SignUpButton>
                </>
              ) : null}

              <Link
                href="/submit"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Submit Verse
              </Link>

              {user?.username && (
                <Link
                  href={`/profile/${user.username}`}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  My Profile
                </Link>
              )}
            </div>
          </div>
        </div>
        <div className="border-t mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} MyVerse. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact Us
            </Link>
            <Link
              href="/privacy"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
