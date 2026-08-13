import { postsData } from "@/content/notes";
import { NotesIsland } from "./island";
import "./notes.css";

export function Notes() {
  return (
    <section id="notes" className="plate artboard notes">
      <div className="artboard__stage notes__stage">
        <div className="notes__grid">
          <div className="notes__intro">
            <h2 className="notes__title">
              <span>NOTES,</span>
              <br />
              <span className="notes__title-dim">NOT TAKES</span>
            </h2>

            <p className="notes__dek body">
              Long-form case studies on builds I still maintain. Written after
              launch, not during.
            </p>

            <a href="/notes" className="cta">
              ALL NOTES →
            </a>

            <div className="notes__index">
              <div className="label notes__index-label">UNDER THIS PAGE</div>
              <div data-rail className="notes__rail">
                {postsData.map((post, idx) => (
                  <div key={post.id} data-cell={idx} className="notes__cell">
                    {post.title}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="notes__carousel">
            {postsData.map((post, idx) => (
              <article key={post.id} data-page={idx} className="notes__page">
                <div className="notes__under" data-under />

                <div className="notes__sheet" data-sheet>
                  <div className="notes__thumb" />

                  <div className="notes__caption">
                    <div className="notes__caption-inner">
                      <div className="label notes__caption-meta">
                        {post.date} · {post.readTime} · {post.category}
                      </div>
                      <h3 className="notes__caption-title title">
                        {post.title}
                      </h3>
                      <div className="notes__caption-dek body">{post.dek}</div>
                    </div>
                    <a href={`/notes/${post.id}`} className="cta">
                      READ THE NOTE →
                    </a>
                  </div>

                  <div className="notes__dim" data-dim />
                </div>

                <div className="notes__flap" data-flap />
                <div className="notes__hot" data-hot />
              </article>
            ))}
          </div>
        </div>

        <div className="notes__frame" />

        <NotesIsland />
      </div>
    </section>
  );
}
