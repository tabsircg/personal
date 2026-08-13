"use client";

import { mountVoiceDeck } from "@/toys/voice-deck";
import { useToy } from "@/toys/use-toy";
import "./voice.css";

type Props = {
  previewCount?: number;
  autoAdvance?: boolean;
  oblique?: number;
};

export function Voice({
  previewCount = 1,
  autoAdvance = true,
  oblique = 13,
}: Props) {
  const rootRef = useToy(mountVoiceDeck, {
    previewCount,
    autoAdvance,
    oblique,
  });

  return (
    <section id="voice" ref={rootRef} className="plate voice">
      <div className="voice__grid-bg" />
      <div className="voice__accent-glow" />
      <div className="voice__blue-glow" />
      <div className="voice__border" />

      <div className="voice__inner">
        <div className="voice__header">
          <span className="label voice__header-label">ON RECORD</span>
          <span className="voice__rule" />
          <span data-count-label className="label voice__header-label">
            ONE VOICE
          </span>
        </div>

        <h2 className="voice__title display">THEIR WORDS, NOT MINE</h2>

        <div data-grid className="voice__grid">
          <div data-stage className="voice__stage">
            <div
              data-slab
              data-name="Eric Bihr"
              data-years="2025-2026"
              data-duration="14"
              data-ar="1.777"
              className="voice__slab"
            >
              <div className="voice__shadow" />
              <div className="voice__edge-right" />
              <div className="voice__edge-top" />
              <div data-face className="voice__face">
                <canvas data-canvas className="voice__canvas" />
                <video
                  data-video
                  muted
                  loop
                  playsInline
                  className="voice__video"
                />
                <div data-sheen className="voice__sheen" />
                <div data-dim className="voice__dim" />
                <div data-chrome className="voice__chrome">
                  <button
                    data-sound
                    aria-label="Sound"
                    className="voice__sound-btn"
                  >
                    <svg viewBox="0 0 20 15" fill="none" className="voice__svg">
                      <rect
                        data-bar
                        x="0"
                        y="6"
                        width="2.4"
                        height="3"
                        fill="currentColor"
                      />
                      <rect
                        data-bar
                        x="4.6"
                        y="6"
                        width="2.4"
                        height="3"
                        fill="currentColor"
                      />
                      <rect
                        data-bar
                        x="9.2"
                        y="6"
                        width="2.4"
                        height="3"
                        fill="currentColor"
                      />
                      <rect
                        data-bar
                        x="13.8"
                        y="6"
                        width="2.4"
                        height="3"
                        fill="currentColor"
                      />
                      <line
                        data-strike
                        x1="0.5"
                        y1="14.5"
                        x2="17.5"
                        y2="0.5"
                        stroke="currentColor"
                        strokeWidth="1.1"
                      />
                    </svg>
                  </button>
                  <span data-tc className="label voice__timecode">
                    00:00 / 00:14
                  </span>
                </div>
                <div data-prog className="voice__progress" />
              </div>
            </div>
          </div>

          <div className="voice__quote-wrapper">
            <span className="voice__quote">&ldquo;</span>
            <div data-tstack className="voice__tstack">
              <div data-tblock className="voice__tblock">
                <p data-at="0" className="voice__text body">
                  If you have a chance to work with him,
                </p>
                <p data-at="4.4" className="voice__text body">
                  I would absolutely pick him over anybody else.
                </p>
                <div className="voice__meta">
                  <span className="name">Eric Bihr</span>
                  <span className="label voice__meta-year">2025-2026</span>
                </div>
              </div>
            </div>
            <div data-roster className="voice__roster" />
          </div>
        </div>
      </div>
    </section>
  );
}
