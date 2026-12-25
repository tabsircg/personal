"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { MagnifyingGlass, Plus, Trash } from "@phosphor-icons/react";
import { Button } from "@zyncat/ui/button";
import { TextField } from "@zyncat/ui/text-field";
import type { CursorPage } from "@tabsircg/schemas/api";
import type { BlogFormData } from "@tabsircg/schemas/blog";
import { deleteBlog } from "@/actions/blogActions";
import { Blank, Blanks } from "@/components/blank";
import { PenMark, PenNote } from "@/components/pen/pen-mark";
import { PageHeader } from "@/components/ui/common/PageHeader";
import { routes } from "@/config/routes";
import { useCustomSWR } from "@/hooks/useCustomSwr";
import { getTimeSince } from "@/lib/appUtils";
import { callWithToast } from "@/lib/utils";
import { useBlogEditorStore } from "@/stores/BlogEditorStore";
import useUIStore from "@/stores/UIStore";

export default function DraftsPage() {
  const [search, setSearch] = useState("");
  const { data, error, isLoading, mutate } = useCustomSWR<
    CursorPage<BlogFormData>
  >("/api/blogs?status=draft", { revalidateIfStale: true });
  const { openCreateDialog, openAiDraftDialog } = useBlogEditorStore.getState();

  const drafts = data?.items ?? [];
  const term = search.toLowerCase();
  const matching = drafts
    .filter((draft) =>
      [draft.title, draft.metaDescription, ...(draft.tags ?? [])].some((text) =>
        (text ?? "").toLowerCase().includes(term),
      ),
    )
    .sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0));

  return (
    <>
      <PageHeader title="Drafts">
        <Button variant="secondary" onClick={openAiDraftDialog}>
          Draft with AI
        </Button>
        <Button onClick={openCreateDialog}>
          <Plus />
          New draft
        </Button>
      </PageHeader>

      {drafts.length > 0 && (
        <TextField
          type="search"
          className="mb-6 w-full sm:w-80"
          placeholder="Search drafts"
          leadingIcon={<MagnifyingGlass />}
          clearable
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          htmlProps={{ "aria-label": "Search drafts" }}
        />
      )}

      {isLoading && !data ? (
        <Blanks label="Loading drafts">
          {[52, 66, 44].map((width) => (
            <div
              key={width}
              className="flex h-28 flex-col justify-center gap-4 border-t border-subtle"
            >
              <Blank w={`${width}%`} h="1.75rem" />
              <Blank w="16rem" />
            </div>
          ))}
        </Blanks>
      ) : error && !data ? (
        <div className="flex flex-col items-start gap-4">
          <p className="text-secondary">
            Your drafts didn’t load. Nothing you wrote is lost.
          </p>
          <Button onClick={() => mutate()}>Try again</Button>
        </div>
      ) : drafts.length === 0 ? (
        <div className="flex items-center gap-4 border-t border-subtle py-12">
          <p className="head text-title-lg">No drafts open</p>
          <PenMark shape="hook" width={44} delay={0.3} />
          <PenNote delay={0.6}>a title is enough to start</PenNote>
        </div>
      ) : matching.length === 0 ? (
        <p className="border-t border-subtle py-10 text-secondary">
          No draft matches “{search}”.
        </p>
      ) : (
        matching.map((draft, index) => (
          <DraftRow
            key={draft.blogId}
            draft={draft}
            index={index}
            onDeleted={() => mutate()}
          />
        ))
      )}
      {drafts.length > 0 && (
        <p className="border-t border-subtle pt-4 text-caption text-muted">
          {drafts.length} {drafts.length === 1 ? "draft" : "drafts"}
        </p>
      )}
    </>
  );
}

function DraftRow({
  draft,
  index,
  onDeleted,
}: {
  draft: BlogFormData;
  index: number;
  onDeleted: () => void;
}) {
  const title = draft.title || "Untitled";

  const confirmDelete = () =>
    useUIStore.getState().openModal("confirmation", {
      data: {
        title: "Delete this draft?",
        message: `${title} is gone for good. A published version stays up.`,
        confirmText: "Delete draft",
        danger: true,
        onConfirm: async () => {
          const result = await callWithToast(() => deleteBlog(draft.blogId), {
            loading: "Deleting the draft",
            success: "Draft deleted",
            err: "The draft wasn’t deleted",
          });
          if (result?.status === "success") onDeleted();
        },
      },
    });

  return (
    <article
      className="rise flex items-start justify-between gap-6 border-t border-subtle py-6"
      style={{ "--rise": index } as CSSProperties}
    >
      <div className="min-w-0">
        <h2>
          <Link
            href={routes.postEditor(draft.blogId)}
            className="head text-title-lg text-balance transition-colors duration-base hover:text-accent"
          >
            {title}
          </Link>
        </h2>
        <p className="mt-1 line-clamp-2 max-w-prose text-secondary">
          {draft.dek || draft.metaDescription || "No description yet"}
        </p>
        <p className="mt-3 text-caption text-muted">
          Edited {getTimeSince(draft.updatedAt || 0)}, {draft.readTime ?? 0} min
          read
          {draft.tags.length > 0 && `, in ${draft.tags.join(", ")}`}
        </p>
      </div>
      <Button
        variant="ghost"
        iconOnly
        aria-label={`Delete ${title}`}
        onClick={confirmDelete}
      >
        <Trash />
      </Button>
    </article>
  );
}
