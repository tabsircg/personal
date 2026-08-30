import Link from "next/link";
import { postsData } from "@/content/notes";
import "./notes.css";

export function Notes() {
  return (
    <section id="notes" className="plate plate--light notes">
      <div className="notes__wrap">
        <div className="notes__intro">
          <h2 className="notes__title">
            <span>THINGS I&rsquo;VE</span>
            <br />
            <span className="notes__title-dim">WRITTEN</span>
          </h2>

          <p className="notes__dek body">
            Long-form case studies on SaaS builds I still maintain - schema
            decisions, billing bugs, performance work. Written after launch, not
            during.
          </p>

          <Link href="/blog" className="cta">
            ALL NOTES →
          </Link>
        </div>

        <ol className="notes__list">
          {postsData.map((post) => (
            <li key={post.id} className="notes__item">
              <Link href={`/blog/${post.id}`} className="notes__entry">
                <div className="notes__entry-text">
                  <div className="label notes__entry-meta">
                    {post.date} · {post.readTime} · {post.category}
                  </div>
                  <h3 className="notes__entry-title">{post.title}</h3>
                  <p className="notes__entry-dek body">{post.dek}</p>
                </div>
                <span aria-hidden="true" className="notes__entry-arrow">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
