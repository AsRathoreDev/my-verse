import SectionHeader from "@/components/common/section-header";
import VerseSubmitForm from "@/components/verses/verse-submit-form";
import { SparklesIcon } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Submit a Verse",
  description:
    "Share your thoughts, feelings, stories or daily moments with the MyVerse community.",
};

export default function SubmitPage() {
  return (
    <section className="py-20 bg-muted/20 min-h-[calc(100vh-4rem)]">
      <div className="wrapper">
        <SectionHeader
          title="Submit Your Verse"
          icon={SparklesIcon}
          description="Share your thoughts, feelings, stories, or daily moments with the world."
        />

        <div className="max-w-2xl mx-auto mt-10">
          <VerseSubmitForm />
        </div>
      </div>
    </section>
  );
}
