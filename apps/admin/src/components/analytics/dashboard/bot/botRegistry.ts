import {
  MagnifyingGlass,
  ChatCircleDots,
  GraduationCap,
  Robot,
  Bug,
  ChartLineUp,
  ShareNetwork,
  Heartbeat,
  Terminal,
  Archive as ArchiveIcon,
  type Icon,
} from "@phosphor-icons/react";
import type { BotCategory } from "@tabsircg/schemas/analytics";

export interface CategoryMeta {
  label: string;
  icon: Icon;
}

export const BOT_CATEGORIES: Record<BotCategory, CategoryMeta> = {
  search_index: { label: "Indexing", icon: MagnifyingGlass },
  answer_fetch: { label: "Answers", icon: ChatCircleDots },
  training: { label: "Training", icon: GraduationCap },
  ai_crawler: { label: "AI", icon: Robot },
  seo: { label: "SEO", icon: ChartLineUp },
  social: { label: "Previews", icon: ShareNetwork },
  monitoring: { label: "Monitors", icon: Heartbeat },
  tooling: { label: "Scripts", icon: Terminal },
  archive: { label: "Archives", icon: ArchiveIcon },
  generic: { label: "Other", icon: Bug },
};

export function categoryMeta(category: BotCategory): CategoryMeta {
  return BOT_CATEGORIES[category] ?? BOT_CATEGORIES.generic;
}

interface Provider {
  match: RegExp;
  domain: string;
}

const PROVIDERS: Provider[] = [
  {
    match: /gptbot|chatgpt|oai-|openai/i,
    domain: "openai.com",
  },
  { match: /claude|anthropic/i, domain: "anthropic.com" },
  {
    match: /gemini|google-extended|googlebot|google/i,
    domain: "google.com",
  },
  { match: /perplexity/i, domain: "perplexity.ai" },
  { match: /bing|msnbot/i, domain: "bing.com" },
  { match: /duckduck/i, domain: "duckduckgo.com" },
  {
    match: /bytespider|bytedance|tiktok/i,
    domain: "bytedance.com",
  },
  { match: /ccbot|commoncrawl/i, domain: "commoncrawl.org" },
  { match: /amazonbot|amazon/i, domain: "amazon.com" },
  { match: /applebot|apple/i, domain: "apple.com" },
  { match: /meta-|facebook|facebot/i, domain: "meta.com" },
  { match: /yandex/i, domain: "yandex.com" },
  { match: /mistral/i, domain: "mistral.ai" },
];

export interface BotMeta {
  label: string;
  domain: string | null;
}

export function resolveBot(name: string): BotMeta {
  const provider = PROVIDERS.find((p) => p.match.test(name));
  return {
    label: name,
    domain: provider?.domain ?? null,
  };
}
