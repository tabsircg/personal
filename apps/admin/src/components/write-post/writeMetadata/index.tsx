"use client";

import { useState, useTransition, type ReactNode } from "react";
import { X } from "@phosphor-icons/react";
import { docToText } from "@open-notion/editor";
import type { BlogFormData } from "@tabsircg/schemas/blog";
import { Button } from "@zyncat/ui/button";
import { Sheet } from "@zyncat/ui/sheet";
import { generateBlogMetadata } from "@/actions/aiActions";
import { callWithToast } from "@/lib/utils";
import { useBlogEditorStore } from "@/stores/BlogEditorStore";
import ConfigSelect from "./ConfigSelect";
import CoverImageSection from "./CoverImageSection";
import { FeatureRow } from "./FeatureRow";
import { SuggestionField } from "./SuggestionField";
import {
  applyAll,
  countPending,
  type ProseKey,
  type Suggestion,
} from "./suggestions";
import TagsSection from "./TagsSection";

const NO_SUGGESTIONS: Suggestion = {};

export default function PostSettings({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [suggestion, setSuggestion] = useState(NO_SUGGESTIONS);

  const settle = (field: ProseKey) =>
    setSuggestion((current) => ({ ...current, [field]: undefined }));
  const prose = (field: ProseKey) => ({
    field,
    suggested: suggestion[field],
    onSettled: settle,
  });

  return (
    <Sheet side="right" open={open} onOpenChange={(next) => !next && onClose()}>
      <div role="dialog" aria-label="Post settings" className="sheet">
        <header className="flex items-center justify-between pb-2">
          <h2 className="head text-title-lg">Post settings</h2>
          <Button variant="ghost" iconOnly aria-label="Close" onClick={onClose}>
            <X />
          </Button>
        </header>

        <AiSuggestions suggestion={suggestion} onChange={setSuggestion} />

        <Section title="The post" isComplete={hasBasics}>
          <SuggestionField {...prose("title")} label="Title" />
          <SuggestionField
            {...prose("dek")}
            label="Subtitle"
            helper="One line that makes someone start reading."
          />
          <SuggestionField {...prose("excerpt")} label="Excerpt" isLong />
          <div className="grid gap-4 sm:grid-cols-2">
            <FormConfigSelect label="Kind" field="kinds" formKey="kind" />
            <FormConfigSelect
              label="Schema type"
              field="schemaTypes"
              formKey="schemaType"
            />
          </div>
          <TagsSection
            suggested={suggestion.tags}
            onSuggestedChange={(tags) =>
              setSuggestion((current) => ({ ...current, tags }))
            }
          />
          <FeatureRow />
        </Section>

        <Section title="Cover" isComplete={(form) => !!form.coverImageUrl}>
          <CoverImageSection />
        </Section>

        <Section
          title="In search results"
          isComplete={(form) => !!(form.seoTitle && form.metaDescription)}
        >
          <SuggestionField {...prose("seoTitle")} label="Search title" />
          <SuggestionField
            {...prose("metaDescription")}
            label="Search description"
            isLong
          />
        </Section>

        <Section
          title="When it’s shared"
          isComplete={(form) => !!(form.socialTitle && form.socialDescription)}
        >
          <SuggestionField {...prose("socialTitle")} label="Social title" />
          <SuggestionField
            {...prose("socialDescription")}
            label="Social description"
            isLong
          />
        </Section>

        <div className="flex justify-end border-t border-subtle pt-6">
          <Button onClick={onClose}>Save settings</Button>
        </div>
      </div>
    </Sheet>
  );
}

const hasBasics = (form: BlogFormData) =>
  !!(form.title && form.dek && form.excerpt && form.kind && form.schemaType);

function Section({
  title,
  isComplete,
  children,
}: {
  title: string;
  isComplete: (form: BlogFormData) => boolean;
  children: ReactNode;
}) {
  const complete = useBlogEditorStore((s) => isComplete(s.blogFormData));
  return (
    <section className="border-t border-subtle py-7">
      <div className="flex items-baseline justify-between pb-5">
        <h3 className="head text-title">{title}</h3>
        <span className="text-caption text-muted">
          {complete ? "Filled in" : "Something is empty"}
        </span>
      </div>
      <div className="flex flex-col gap-5">{children}</div>
    </section>
  );
}

function FormConfigSelect({
  label,
  field,
  formKey,
}: {
  label: string;
  field: "kinds" | "schemaTypes";
  formKey: "kind" | "schemaType";
}) {
  const value = useBlogEditorStore((s) => s.blogFormData[formKey]);
  return (
    <ConfigSelect
      label={label}
      field={field}
      value={value}
      onChange={(next) =>
        useBlogEditorStore.getState().setBlogFormData({ [formKey]: next })
      }
    />
  );
}

function AiSuggestions({
  suggestion,
  onChange,
}: {
  suggestion: Suggestion;
  onChange: (suggestion: Suggestion) => void;
}) {
  const hasContent = useBlogEditorStore(
    (s) => (s.blogFormData.content?.content?.length ?? 0) > 0,
  );
  const count = useBlogEditorStore((s) =>
    countPending(suggestion, s.blogFormData),
  );
  const [isGenerating, startGenerating] = useTransition();

  const generate = () =>
    startGenerating(async () => {
      const { content } = useBlogEditorStore.getState().blogFormData;
      const text = content && (await docToText(content));
      if (!text) return;
      const result = await callWithToast(() => generateBlogMetadata(text), {
        loading: "Reading the post and the web",
        success: "Suggestions ready",
        err: "No suggestions came back. Nothing was changed.",
      });
      if (result?.status === "success") onChange(result.data);
    });

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
      <p className="text-secondary">
        {count > 0
          ? `${count} ${count === 1 ? "suggestion" : "suggestions"} below`
          : hasContent
            ? "AI can read the post and fill these in."
            : "Write something first, then AI can fill these in."}
      </p>
      {count > 0 ? (
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onChange(NO_SUGGESTIONS)}
          >
            Discard all
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              useBlogEditorStore
                .getState()
                .setBlogFormData(applyAll(suggestion));
              onChange(NO_SUGGESTIONS);
            }}
          >
            Use all
          </Button>
        </div>
      ) : (
        <Button
          variant="secondary"
          size="sm"
          disabled={!hasContent}
          loading={isGenerating}
          onClick={generate}
        >
          Suggest
        </Button>
      )}
    </div>
  );
}
