import type { Metadata } from "next";
import { ScrollTextIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms and conditions for using MyVerse.",
};

export default function TermsPage() {
  return (
    <section className="py-20 bg-muted/20 min-h-[calc(100vh-4rem)]">
      <div className="wrapper max-w-2xl mx-auto">

        <div className="flex items-center gap-3 mb-2">
          <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <ScrollTextIcon className="size-5 text-primary" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Terms of Use</h1>
        </div>
        <p className="text-sm text-muted-foreground mb-10">
          Last updated: June 2025
        </p>

        <div className="bg-background rounded-xl border p-6 space-y-6 text-sm leading-relaxed">

          <div>
            <h2 className="font-semibold text-base mb-2">
              Who can use MyVerse
            </h2>
            <p className="text-muted-foreground">
              MyVerse is open to anyone who wants to express themselves through
              writing. By using this platform, you agree to these terms. You
              must be at least 13 years old to create an account.
            </p>
          </div>

          <div className="h-px bg-border" />

          <div>
            <h2 className="font-semibold text-base mb-2">
              What you can post
            </h2>
            <p className="text-muted-foreground">
              You can share thoughts, feelings, stories, and daily logs.
              Content must be your own original writing. Do not post content
              that is hateful, harmful, or violates anyone &apos s privacy.
            </p>
          </div>

          <div className="h-px bg-border" />

          <div>
            <h2 className="font-semibold text-base mb-2">
              Ownership of your content
            </h2>
            <p className="text-muted-foreground">
              You own everything you write on MyVerse. By posting, you give
              MyVerse permission to display your content on the platform. We
              will never claim ownership of your words.
            </p>
          </div>

          <div className="h-px bg-border" />

          <div>
            <h2 className="font-semibold text-base mb-2">
              What we can do
            </h2>
            <p className="text-muted-foreground">
              We reserve the right to remove content that violates these terms
              or is reported as harmful. Accounts that repeatedly violate our
              guidelines may be suspended.
            </p>
          </div>

          <div className="h-px bg-border" />

          <p className="text-xs text-muted-foreground">
            Questions? Contact us at support@myverse.app
          </p>

        </div>
      </div>
    </section>
  );
}