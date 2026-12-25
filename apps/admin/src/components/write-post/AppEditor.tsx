"use client";

import { useEffect, useRef, useState } from "react";
import {
  OpenNotionView,
  useOpenNotion,
  type DocContent,
  type TypedEditor,
} from "@open-notion/editor";
import type { BlogFormData } from "@tabsircg/schemas/blog";
import { useBlogEditorStore } from "@/stores/BlogEditorStore";
import EditorHeader, { type EditorPanel } from "./EditorHeader";
import Preview from "./Preview";
import { PublishBlog } from "./PublishBlog";
import PostSettings from "./writeMetadata";

const { saveDraft, setBlogFormData } = useBlogEditorStore.getState();

export default function TextEditor({
  blogFormData,
}: {
  blogFormData: BlogFormData;
}) {
  const [panel, setPanel] = useState<EditorPanel | null>(null);
  const lastDocRef = useRef<TypedEditor["state"]["doc"] | null>(null);

  const editor = useOpenNotion({
    content: blogFormData.content!,
    throttle: 500,
    onChange: async (json: DocContent) => {
      if (!lastDocRef.current || !editor) return;
      if (editor.state.doc.eq(lastDocRef.current)) return;
      lastDocRef.current = editor.state.doc;
      await saveDraft(json);
    },
  });

  useEffect(() => {
    if (!editor) return;
    useBlogEditorStore.setState({ blogFormData, saveStatus: "idle" });
    lastDocRef.current = editor.state.doc;
  }, [editor, blogFormData]);

  if (!editor) return null;

  const save = () => saveDraft(editor.getJSON());

  return (
    <>
      <EditorHeader isBusy={panel !== null} onOpen={setPanel} />
      <div className="mx-auto max-w-4xl pt-6 md:pt-10">
        <TitleField onCommit={save} />
        <OpenNotionView
          editor={editor}
          className="min-h-svh w-full py-6 md:px-14"
        />
      </div>
      <Preview
        open={panel === "preview"}
        onOpenChange={() => setPanel(null)}
        editor={editor}
      />
      <PostSettings
        open={panel === "settings"}
        onClose={() => {
          setPanel(null);
          save();
        }}
      />
      <PublishBlog
        blogId={blogFormData.blogId}
        isOpen={panel === "publish"}
        onClose={() => setPanel(null)}
        onSave={save}
      />
    </>
  );
}

function TitleField({ onCommit }: { onCommit: () => void }) {
  const title = useBlogEditorStore((s) => s.blogFormData.title);
  const committedRef = useRef(title);

  return (
    <textarea
      rows={1}
      aria-label="Title"
      placeholder="Untitled"
      value={title}
      onFocus={() => {
        committedRef.current = title;
      }}
      onChange={(e) =>
        setBlogFormData({ title: e.target.value.replace(/\n/g, " ") })
      }
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          e.currentTarget.blur();
        }
      }}
      onBlur={() => {
        if (title !== committedRef.current) onCommit();
      }}
      className="post-title-field head text-display md:px-14"
    />
  );
}
