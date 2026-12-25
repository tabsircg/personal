"use client";

import { useState } from "react";
import { CaretDown, MagnifyingGlass } from "@phosphor-icons/react";
import { Button } from "@zyncat/ui/button";
import { Select } from "@zyncat/ui/select";
import { Tabs } from "@zyncat/ui/tabs";
import { TextField } from "@zyncat/ui/text-field";
import type { CursorPage } from "@tabsircg/schemas/api";
import { BlogStatus } from "@tabsircg/schemas/blog";
import type { BlogConfig } from "@/actions/configActions";
import { Blank, Blanks } from "@/components/blank";
import { useCustomSWR } from "@/hooks/useCustomSwr";
import { cn } from "@/lib/utils";
import { useBlogEditorStore } from "@/stores/BlogEditorStore";
import type { ListedPost } from "./PostMenu";
import { PostRow } from "./PostRow";

const ALL = "all";
const NO_FILTERS = { status: ALL, kind: ALL, schemaType: ALL };
type Filters = typeof NO_FILTERS;

const STATUS_TABS = [
  { value: ALL, label: "All" },
  { value: BlogStatus.published, label: "Published" },
  { value: BlogStatus.unpublished, label: "Unpublished" },
  { value: BlogStatus.archived, label: "Archived" },
];

function blogsUrl(filters: Filters) {
  const query = new URLSearchParams(
    Object.entries(filters).filter(([, value]) => value !== ALL),
  ).toString();
  return `/api/blogs${query && `?${query}`}`;
}

function newestFeatured(posts: ListedPost[]) {
  return posts
    .filter((post) => post.featuredAt != null)
    .sort((a, b) => (b.featuredAt ?? 0) - (a.featuredAt ?? 0))[0];
}

export function PostList() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(NO_FILTERS);
  const { data, error, isLoading, isValidating, mutate } = useCustomSWR<
    CursorPage<ListedPost>
  >(blogsUrl(filters));
  const { data: config } = useCustomSWR<BlogConfig>("/api/config");

  const posts = data?.items ?? [];
  const featured = newestFeatured(posts);
  const term = search.toLowerCase();
  const matching = posts
    .filter((post) =>
      [post.title, post.dek, post.metaDescription].some((text) =>
        text?.toLowerCase().includes(term),
      ),
    )
    .sort((a, b) => Number(b === featured) - Number(a === featured));

  const isFiltered =
    search !== "" || Object.values(filters).some((value) => value !== ALL);
  const clear = () => {
    setSearch("");
    setFilters(NO_FILTERS);
  };
  const setFilter = (key: keyof Filters) => (value: string) =>
    setFilters((current) => ({ ...current, [key]: value }));

  return (
    <>
      <div className="flex flex-wrap items-center gap-3 pb-6">
        <div className="scroll-x">
          <Tabs
            variant="pill"
            name="post-status"
            ariaLabel="Status"
            items={STATUS_TABS}
            value={filters.status}
            onChange={setFilter("status")}
          />
        </div>
        <FilterSelect
          every="Every kind"
          values={config?.kinds}
          value={filters.kind}
          onChange={setFilter("kind")}
        />
        <FilterSelect
          every="Every schema"
          values={config?.schemaTypes}
          value={filters.schemaType}
          onChange={setFilter("schemaType")}
        />
        {isFiltered && (
          <Button variant="ghost" size="sm" onClick={clear}>
            Clear
          </Button>
        )}
        <TextField
          type="search"
          size="sm"
          className="w-full sm:ml-auto sm:w-60"
          placeholder="Search posts"
          leadingIcon={<MagnifyingGlass />}
          clearable
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          htmlProps={{ "aria-label": "Search posts" }}
        />
      </div>

      {isLoading && !data ? (
        <PostListBlank />
      ) : error && !data ? (
        <div className="flex flex-col items-start gap-4 border-t border-subtle py-10">
          <p className="text-secondary">
            Your posts didn’t load. They are still on the site.
          </p>
          <Button onClick={() => mutate()}>Try again</Button>
        </div>
      ) : matching.length === 0 ? (
        <NoPosts isFiltered={isFiltered} onClear={clear} />
      ) : (
        <div className={cn(isValidating && "is-stale")}>
          {matching.map((post, index) => (
            <PostRow
              key={post.blogId}
              post={post}
              index={index}
              isFeatured={post === featured}
              onChanged={() => mutate()}
            />
          ))}
          <p className="border-t border-subtle pt-4 text-caption text-muted">
            {matching.length === posts.length
              ? `${posts.length} ${posts.length === 1 ? "post" : "posts"}`
              : `${matching.length} of ${posts.length} posts`}
          </p>
        </div>
      )}
    </>
  );
}

function FilterSelect({
  every,
  values = [],
  value,
  onChange,
}: {
  every: string;
  values?: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <Select
      ariaLabel={every}
      value={value}
      onChange={onChange}
      options={[
        { value: ALL, label: every },
        ...values.map((option) => ({ value: option, label: option })),
      ]}
      trigger={({ selected }) => (
        <Button variant="secondary" size="sm">
          {selected?.label ?? every}
          <CaretDown size={14} />
        </Button>
      )}
    />
  );
}

function NoPosts({
  isFiltered,
  onClear,
}: {
  isFiltered: boolean;
  onClear: () => void;
}) {
  return (
    <div className="flex flex-col items-start gap-5 border-t border-subtle py-12">
      <p className="head text-title-lg">
        {isFiltered ? "No post fits that" : "Nothing published yet"}
      </p>
      {isFiltered ? (
        <Button variant="secondary" onClick={onClear}>
          Show every post
        </Button>
      ) : (
        <Button onClick={useBlogEditorStore.getState().openCreateDialog}>
          Write the first one
        </Button>
      )}
    </div>
  );
}

function PostListBlank() {
  return (
    <Blanks label="Loading posts">
      {[62, 48, 70, 55].map((width) => (
        <div
          key={width}
          className="flex flex-col gap-4 border-t border-subtle py-6"
        >
          <Blank w={`${width}%`} h="1.75rem" />
          <Blank w="45%" />
          <Blank w="14rem" />
        </div>
      ))}
    </Blanks>
  );
}
