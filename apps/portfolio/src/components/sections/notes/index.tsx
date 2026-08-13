"use client";

import React from "react";
import { mountNotesPeel, postsData } from "@/toys/notes-peel";
import { useToy } from "@/toys/use-toy";
import "./notes.css";

export function Notes() {
  const rootRef = useToy(mountNotesPeel, { dogEar: "medium", showIndex: true });

  return (
    <section id="notes" className="plate artboard notes" ref={rootRef}>
      <div className="artboard__stage notes__stage">
        <div className="notes__grid">
          <div className="notes__intro">
            <div className="notes__meta label">
              <span>NOTES — RECENT WRITING</span>
              <span>CASE STUDIES · TABSIRCG.COM/NOTES</span>
            </div>

            <div className="notes__title">
              <span>NOTES,</span>
              <br />
              <span className="notes__title-dim">NOT TAKES</span>
            </div>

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
              <div key={post.id} data-page={idx} className="notes__page">
                <div className="notes__under" data-under />

                <div className="notes__sheet" data-sheet>
                  <div className="notes__thumb">
                    {React.createElement("image-slot", {
                      id: `note-${post.id}`,
                      shape: "rect",
                      fit: "cover",
                      placeholder: "1200 × 630",
                    })}
                  </div>

                  <div className="notes__caption">
                    <div className="notes__caption-inner">
                      <div className="label notes__caption-meta">
                        {post.date} · {post.readTime} · {post.category}
                      </div>
                      <div className="notes__caption-title title">
                        {post.title}
                      </div>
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
              </div>
            ))}
          </div>
        </div>

        <div className="notes__frame" />
      </div>
    </section>
  );
}
