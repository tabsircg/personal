import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { buttonClass } from "@zyncat/ui/button";
import { BlogStatus } from "@tabsircg/schemas/blog";
import Img from "@/components/ui/image";
import { routes } from "@/config/routes";
import { cn } from "@/lib/utils";
import { PostMenu, postUrl, type ListedPost } from "./PostMenu";

const DATE = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});

const STATUS_NOTE: Partial<Record<BlogStatus, string>> = {
  [BlogStatus.draft]: "Draft",
  [BlogStatus.unpublished]: "Unpublished",
  [BlogStatus.archived]: "Archived",
};

export function PostRow({
  post,
  index,
  isFeatured,
  onChanged,
}: {
  post: ListedPost;
  index: number;
  isFeatured: boolean;
  onChanged: () => void;
}) {
  const status = post.status && STATUS_NOTE[post.status];

  return (
    <article
      className={cn(
        "rise flex flex-wrap items-start gap-x-8 gap-y-4 border-t border-subtle",
        isFeatured ? "py-8" : "py-6",
      )}
      style={{ "--rise": index } as CSSProperties}
    >
      {isFeatured && post.coverImageUrl && (
        <Img
          src={post.coverImageUrl}
          className="aspect-video w-full rounded-lg object-cover md:w-72"
        />
      )}
      <div className="min-w-0 flex-1 basis-80">
        <h2>
          <Link
            href={routes.postEditor(post.blogId)}
            className={cn(
              "head text-balance transition-colors duration-base hover:text-accent",
              isFeatured ? "text-display" : "text-title-lg",
            )}
          >
            {post.title}
          </Link>
        </h2>
        <p className="mt-1 line-clamp-2 max-w-prose text-secondary">
          {post.dek || post.metaDescription || "No description yet"}
        </p>
        <p className="mt-3 text-caption text-muted">
          {isFeatured && <strong className="text-strong">Featured. </strong>}
          {status && <strong className="text-strong">{status}. </strong>}
          {post.createdAt && `${DATE.format(new Date(post.createdAt))}, `}
          {post.readTime} min read
          {post.tags.length > 0 && `, in ${post.tags.join(", ")}`}
        </p>
      </div>
      {post.status !== BlogStatus.draft && (
        <dl className="flex gap-6 md:text-right">
          <Stat label="Views" value={post.stats.views} />
          <Stat label="Score" value={post.stats.score} />
          <Stat label="Shares" value={post.stats.shares} />
        </dl>
      )}
      <div className="flex items-center">
        {post.status === BlogStatus.published && (
          <a
            href={postUrl(post.slug)}
            target="_blank"
            rel="noreferrer"
            aria-label={`Read ${post.title} on the site`}
            className={buttonClass({ variant: "ghost", iconOnly: true })}
          >
            <ArrowUpRight />
          </a>
        )}
        <PostMenu post={post} onChanged={onChanged} />
      </div>
    </article>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex min-w-10 flex-col-reverse">
      <dt className="text-micro text-muted">{label}</dt>
      <dd className="head text-heading tnum">{value.toLocaleString()}</dd>
    </div>
  );
}
