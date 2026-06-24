import type { Metadata } from "next";
import { ShieldIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How MyVerse handles your data and privacy.",
};

export default function PrivacyPage() {
  return (
    <section className="py-20 bg-muted/20 min-h-[calc(100vh-4rem)]">
      <div className="wrapper max-w-2xl mx-auto">

        <div className="flex items-center gap-3 mb-2">
          <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <ShieldIcon className="size-5 text-primary" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
        </div>
        <p className="text-sm text-muted-foreground mb-10">
          Last updated: June 2025
        </p>

        <div className="bg-background rounded-xl border p-6 space-y-6 text-sm leading-relaxed">

          <div>
            <h2 className="font-semibold text-base mb-2">
              What data we collect
            </h2>
            <p className="text-muted-foreground">
              When you create an account, we collect your name, username, and
              email address through Clerk (our authentication provider). When
              you submit a verse, we store your content, tags, and profile
              information alongside it.
            </p>
          </div>

          <div className="h-px bg-border" />

          <div>
            <h2 className="font-semibold text-base mb-2">
              How we use your data
            </h2>
            <p className="text-muted-foreground">
              Your data is used solely to provide the MyVerse experience —
              showing your verses on your profile, attributing authorship, and
              enabling features like voting. We do not sell your data to third
              parties.
            </p>
          </div>

          <div className="h-px bg-border" />

          <div>
            <h2 className="font-semibold text-base mb-2">
              Third-party services
            </h2>
            <p className="text-muted-foreground">
              MyVerse uses Clerk for authentication and Neon (PostgreSQL) for
              data storage. Both are reputable services with their own privacy
              policies. We recommend reviewing them as well.
            </p>
          </div>

          <div className="h-px bg-border" />

          <div>
            <h2 className="font-semibold text-base mb-2">
              Deleting your data
            </h2>
            <p className="text-muted-foreground">
              You can delete your verses at any time from your profile. To
              permanently delete your account and all associated data, contact
              us at{" "}
              <a
                href="mailto:adityakumar1142007@gmail.com"
                className="text-primary hover:underline"
              >
                adityakumar1142007@gmail.com
              </a>
              .
            </p>
          </div>

          <div className="h-px bg-border" />

          <p className="text-xs text-muted-foreground">
            Questions about this policy? Reach out at adityakumar1142007@gmail.com
          </p>

        </div>
      </div>
    </section>
  );
}