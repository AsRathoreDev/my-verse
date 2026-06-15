"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import FormField from "@/components/common/forms/form-field";
import FormSelect from "@/components/common/forms/form-select";
import { createVerse, type ActionState } from "@/lib/verses/actions";
import { verseTypeOptions } from "@/lib/verses/schema";
import { Loader2Icon, SendIcon } from "lucide-react";

const initialState: ActionState = {
  success: false,
  errors: {},
};

export default function VerseSubmitForm() {
  const [state, formAction, pending] = useActionState(
    createVerse,
    initialState
  );

  return (
    <form action={formAction} className="space-y-6">

      {/* Type Select */}
      <FormSelect
        label="Format"
        id="type"
        name="type"
        required
        defaultValue="thought"
        options={verseTypeOptions}
        error={state.errors?.type?.[0]}
      />

      {/* Title */}
      <FormField
        label="Title"
        id="title"
        name="title"
        placeholder="Give your verse a title..."
        required
        error={state.errors?.title?.[0]}
        helpText="A short, catchy title for your verse."
      />

      {/* Content */}
      <FormField
        as="textarea"
        label="Your Verse"
        id="content"
        name="content"
        placeholder="Write what's on your mind..."
        required
        rows={8}
        error={state.errors?.content?.[0]}
        helpText="Write freely — thoughts, feelings, stories, or your day."
      />

      {/* Tags */}
      <FormField
        label="Tags"
        id="tags"
        name="tags"
        placeholder="e.g. midnight, growth, honest"
        error={state.errors?.tags?.[0]}
        helpText="Comma-separated tags to help others find your verse."
      />

      {/* General error message */}
      {state.message && (
        <p className="text-sm text-destructive bg-destructive/10 px-4 py-2 rounded-md">
          {state.message}
        </p>
      )}

      {/* Submit Button */}
      <Button type="submit" disabled={pending} className="w-full gap-2">
        {pending ? (
          <>
            <Loader2Icon className="size-4 animate-spin" />
            Publishing...
          </>
        ) : (
          <>
            <SendIcon className="size-4" />
            Publish Verse
          </>
        )}
      </Button>

    </form>
  );
}