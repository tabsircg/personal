import { testimonials } from "@/content/voice";
import { VoiceIsland } from "./island";
import "./voice.css";

type Props = {
  previewCount?: number;
  autoAdvance?: boolean;
  oblique?: number;
};

const clock = (seconds: number) =>
  `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(
    Math.floor(seconds % 60),
  ).padStart(2, "0")}`;

export function Voice({
  previewCount = 1,
  autoAdvance = true,
  oblique = 13,
}: Props) {
  return (
    <section id="voice" className="plate plate--recessed voice">
      <div className="voice__accent-glow" />
      <div className="voice__blue-glow" />

      <div className="voice__inner">
        <h2
          className="voice__title display"
          data-cgd-scroll="proof_seen"
          data-cgd-scroll-threshold="0.5"
        >
          WHAT CLIENTS SAY
        </h2>

        <div data-grid className="voice__grid">
          <div data-stage className="voice__stage">
            {testimonials.map((person) => (
              <div
                key={person.name}
                data-slab
                data-name={person.name}
                data-years={person.years}
                data-duration={person.duration}
                data-ar={person.aspectRatio}
                data-src={person.src}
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
                      <svg
                        viewBox="0 0 20 15"
                        fill="none"
                        className="voice__svg"
                      >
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
                      00:00 / {clock(person.duration)}
                    </span>
                  </div>
                  <div data-prog className="voice__progress" />
                </div>
              </div>
            ))}
          </div>

          <div className="voice__quote-wrapper">
            <span className="voice__quote">&ldquo;</span>
            <div data-tstack className="voice__tstack">
              {testimonials.map((person) => (
                <blockquote
                  key={person.name}
                  data-tblock
                  className="voice__tblock"
                >
                  {person.lines.map((line) => (
                    <p
                      key={line.at}
                      data-at={line.at}
                      className="voice__text body"
                    >
                      {line.text}
                    </p>
                  ))}
                  <div className="voice__meta">
                    <span className="name">{person.name}</span>
                    <span className="label voice__meta-year">
                      {person.years}
                    </span>
                  </div>
                </blockquote>
              ))}
            </div>
            <div data-roster className="voice__roster" />
          </div>
        </div>
      </div>

      <VoiceIsland
        previewCount={previewCount}
        autoAdvance={autoAdvance}
        oblique={oblique}
      />
    </section>
  );
}
