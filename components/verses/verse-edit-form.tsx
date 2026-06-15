"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import FormField from "../common/forms/form-field";
import FormSelect from "../common/forms/form-select";
import { updateVerse, type ActionState } from "@/lib/verses/actions";
import { verseTypeOptions } from "@/lib/verses/schema";
import { Loader2Icon, SaveIcon } from "lucide-react";
import { InferSelectModel } from "drizzle-orm";
import { verses } from "@/db/schema";

type Verse = InferSelectModel<typeof verses>;

const initialState: ActionState = {
  success: false,
  errors: {},
};

export default function VerseEditForm({ verse }: { verse: Verse }) {
  // Bind verseId to updateVerse
  const updateVerseWithId = updateVerse.bind(null, verse.id);

  const [state, formAction, pending] = useActionState(
    updateVerseWithId,
    initialState
  );

  return (
    <form action={formAction} className="space-y-6">

      <FormSelect
        label="Format"
        id="type"
        name="type"
        required
        defaultValue={verse.type}
        options={verseTypeOptions}
        error={state.errors?.type?.[0]}
      />

      <FormField
        label="Title"
        id="title"
        name="title"
        defaultValue={verse.title}
        placeholder="Give your verse a title..."
        required
        error={state.errors?.title?.[0]}
      />

      <FormField
        as="textarea"
        label="Your Verse"
        id="content"
        name="content"
        defaultValue={verse.content}
        placeholder="Write what's on your mind..."
        required
        rows={8}
        error={state.errors?.content?.[0]}
      />

      <FormField
        label="Tags"
        id="tags"
        name="tags"
        defaultValue={Array.isArray(verse.tags) ? verse.tags.join(", ") : ""}
        placeholder="e.g. midnight, growth, honest"
        error={state.errors?.tags?.[0]}
        helpText="Comma-separated tags."
      />

      {state.message && (
        <p className="text-sm text-destructive bg-destructive/10 px-4 py-2 rounded-md">
          {state.message}
        </p>
      )}

      <Button type="submit" disabled={pending} className="w-full gap-2">
        {pending ? (
          <>
            <Loader2Icon className="size-4 animate-spin" />
            Saving...
          </>
        ) : (
          <>
            <SaveIcon className="size-4" />
            Save Changes
          </>
        )}
      </Button>

    </form>
  );
}