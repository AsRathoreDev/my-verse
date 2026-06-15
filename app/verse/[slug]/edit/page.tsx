import { getVerseBySlug } from "@/lib/verses/verse-select";
import { auth } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";
import SectionHeader from "@/components/common/section-header";
import VerseEditForm from "@/components/verses/verse-edit-form";
import { PencilIcon } from "lucide-react";

interface EditPageProps {
  params: Promise<{ slug: string }>;
}

export default async function EditVersePage({ params }: EditPageProps) {
  const { slug } = await params;
  const { userId } = await auth();

  const verse = await getVerseBySlug(slug);

  if (!verse) notFound();

  // Sirf owner edit kar sake
  if (verse.authorId !== userId) {
    redirect(`/verse/${slug}`);
  }

  return (
    <section className="py-20 bg-muted/20 min-h-[calc(100vh-4rem)]">
      <div className="wrapper">

        <SectionHeader
          title="Edit Your Verse"
          icon={PencilIcon}
          description="Make changes to your verse below."
        />

        <div className="max-w-2xl mx-auto mt-10">
          <VerseEditForm verse={verse} />
        </div>

      </div>
    </section>
  );
}