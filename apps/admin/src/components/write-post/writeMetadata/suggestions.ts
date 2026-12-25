import type { AIBlogMetadata } from "@tabsircg/schemas/ai";
import type { BlogFormData } from "@tabsircg/schemas/blog";

export type Suggestion = Partial<AIBlogMetadata>;
export type ProseKey = Exclude<keyof AIBlogMetadata, "tags">;

export const PROSE_KEYS: ProseKey[] = [
  "title",
  "dek",
  "excerpt",
  "seoTitle",
  "metaDescription",
  "socialTitle",
  "socialDescription",
];

const normalize = (text = "") => text.trim().toLowerCase();

export const pendingText = (
  suggested: string | undefined,
  current: string | undefined,
) =>
  suggested && normalize(suggested) !== normalize(current) ? suggested : null;

export function pendingTags(
  suggested: string[] | undefined,
  current: string[],
) {
  return {
    additions: suggested?.filter((tag) => !current.includes(tag)) ?? [],
    removals: suggested ? current.filter((t) => !suggested.includes(t)) : [],
  };
}

export function countPending(suggestion: Suggestion, form: BlogFormData) {
  const { additions, removals } = pendingTags(suggestion.tags, form.tags);
  return (
    PROSE_KEYS.filter((key) => pendingText(suggestion[key], form[key])).length +
    Number(additions.length + removals.length > 0)
  );
}

export function applyAll(suggestion: Suggestion): Partial<BlogFormData> {
  return Object.fromEntries(
    Object.entries(suggestion).filter(([, value]) => value?.length),
  );
}
