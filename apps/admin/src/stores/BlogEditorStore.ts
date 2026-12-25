import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { BlogFormData } from "@tabsircg/schemas/blog";
import { saveDraft } from "@/actions/blogActions";
import type { DocContent } from "@open-notion/editor";

interface BlogEditorState {
  blogFormData: BlogFormData;

  isCreateDialogOpen: boolean;
  isAiDraftDialogOpen: boolean;
  saveStatus: "idle" | "saving" | "saved" | "failed";

  setBlogFormData: (data: Partial<BlogFormData>) => void;
  addTag: (tag: string) => void;
  removeTag: (tagToRemove: string) => void;
  openCreateDialog: () => void;
  closeCreateDialog: () => void;
  openAiDraftDialog: () => void;
  closeAiDraftDialog: () => void;

  saveDraft: (latestContent: DocContent) => Promise<boolean>;
}

const defaultBlogFormData: BlogFormData = {
  title: "",
  metaDescription: "",
  tags: [],
  socialTitle: "",
  socialDescription: "",
  coverImageUrl: "",
  content: { type: "doc", content: [] },
  readTime: 0,
  hasDraftChanges: true,
  dek: "",
  excerpt: "",
  seoTitle: "",
  kind: "essay",
  schemaType: "Article",
  slug: "",
  blogId: "",
  parentBlogId: null,
  createdAt: 0,
  updatedAt: 0,
  featuredAt: null,
};

export const useBlogEditorStore = create<BlogEditorState>()(
  devtools(
    (set, get) => ({
      blogFormData: defaultBlogFormData,
      isCreateDialogOpen: false,
      isAiDraftDialogOpen: false,
      saveStatus: "idle",

      setBlogFormData: (data) =>
        set(
          (state) => ({
            blogFormData: { ...state.blogFormData, ...data },
          }),
          false,
          "setBlogFormData",
        ),

      addTag: (rawTag) => {
        const { blogFormData } = get();
        const tag = rawTag.trim().toLowerCase();

        if (tag && !blogFormData.tags.includes(tag)) {
          set(
            (state) => ({
              blogFormData: {
                ...state.blogFormData,
                tags: [...state.blogFormData.tags, tag],
              },
            }),
            false,
            "addTag",
          );
        }
      },

      removeTag: (tagToRemove) =>
        set(
          (state) => ({
            blogFormData: {
              ...state.blogFormData,
              tags: state.blogFormData.tags.filter(
                (tag) => tag !== tagToRemove,
              ),
            },
          }),
          false,
          "removeTag",
        ),

      openCreateDialog: () =>
        set({ isCreateDialogOpen: true }, false, "openCreateDialog"),

      closeCreateDialog: () =>
        set({ isCreateDialogOpen: false }, false, "closeCreateDialog"),

      openAiDraftDialog: () =>
        set({ isAiDraftDialogOpen: true }, false, "openAiDraftDialog"),
      closeAiDraftDialog: () =>
        set({ isAiDraftDialogOpen: false }, false, "closeAiDraftDialog"),

      async saveDraft(latestContent) {
        if (!get().blogFormData.blogId) return false;
        set((state) => ({
          blogFormData: { ...state.blogFormData, content: latestContent },
          saveStatus: "saving",
        }));

        const serialized = JSON.stringify(get().blogFormData);
        const saved = await saveDraft(serialized).then(
          (result) => result.status === "success",
          () => false,
        );
        set({ saveStatus: saved ? "saved" : "failed" });
        return saved;
      },
    }),

    { name: "blog-editor-store" },
  ),
);
