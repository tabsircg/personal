import Image from "next/image";
import Link from "next/link";
import { kindLabel, formatDate, type PostMeta } from "@/lib/postView";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <li className="card">
      <div className="card__frame">
        {post.coverImageUrl ? (
          <Image
            className="card__img"
            src={post.coverImageUrl}
            alt={`Cover image for ${post.title}`}
            fill
            sizes="(max-width: 620px) 100vw, (max-width: 980px) 50vw, 33vw"
          />
        ) : (
          <span className="card__glyph">{kindLabel(post.kind)}</span>
        )}
      </div>

      <div className="card__meta">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span className="card__read">{post.readTime} min read</span>
      </div>

      <h3 className="card__title">
        <Link className="card__link" href={`/blog/${post.slug}`}>
          {post.title}
        </Link>
      </h3>

      <p className="card__dek body">{post.excerpt}</p>
    </li>
  );
}
