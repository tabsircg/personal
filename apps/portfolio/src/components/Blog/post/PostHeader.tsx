import { kindLabel, formatDate, type PostMeta } from "@/lib/posts";
import { Breadcrumb } from "../Breadcrumb";
import { TagPill } from "../TagPill";

export default function PostHeader({ post }: { post: PostMeta }) {
  return (
    <header className="post-head">
      <Breadcrumb
        className="post-head__crumbs"
        crumbs={[
          { label: "tabsircg.com", href: "/" },
          { label: "blog", href: "/blog" },
          { label: post.slug },
        ]}
      />

      <div className="post-head__kicker">
        <span className="post-head__kind">{kindLabel(post.kind)}</span>
        <span className="post-head__rule" aria-hidden="true" />
        <time className="post-head__date" dateTime={post.date}>
          {formatDate(post.date)}
        </time>
      </div>

      <h1 className="post-head__title">{post.title}</h1>

      <p className="post-head__dek">{post.dek}</p>

      <dl className="post-head__facts">
        <div className="post-head__fact">
          <dt>read</dt>
          <dd>
            <span className="post-head__gauge" aria-hidden="true">
              <span style={{ width: `${Math.min(100, post.readTime * 4)}%` }} />
            </span>
            {post.readTime} min
          </dd>
        </div>

        <div className="post-head__fact">
          <dt>tags</dt>
          <dd>
            {post.tags.map((t) => (
              <TagPill key={t} tag={t} />
            ))}
          </dd>
        </div>
      </dl>
    </header>
  );
}
