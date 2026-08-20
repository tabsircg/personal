import { splitAccent } from "@/components/ui/rich-text";
import { PERSON_NAME } from "@/lib/identity";

const PORTRAIT_ALT = `${PERSON_NAME} - full-stack developer, Dhaka`;

export function About({ text, photo }: { text: string; photo: string }) {
  if (!text) return null;

  const paragraphs = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (paragraphs.length === 0) return null;

  const [lead, ...body] = paragraphs;
  let w = 0;

  return (
    <section id="about" className="page-shell">
      <div className="about-panel">
        {photo && (
          <div data-reveal className="about-portrait">
            <img
              src={photo}
              alt={PORTRAIT_ALT}
              loading="lazy"
              decoding="async"
            />
          </div>
        )}

        <p
          data-reveal-words
          className="face-serif mb-8 text-h3 leading-tight text-pretty"
        >
          {splitAccent(lead).flatMap((seg) =>
            seg.text
              .split(" ")
              .filter(Boolean)
              .map((word) => {
                const i = w++;
                return (
                  <span
                    key={i}
                    className="word"
                    style={{ "--word-i": i } as React.CSSProperties}
                  >
                    {seg.accent ? (
                      <em className="text-accent italic">{word}</em>
                    ) : (
                      word
                    )}
                  </span>
                );
              }),
          )}
        </p>

        {body.map((paragraph, i) => (
          <p
            key={i}
            data-reveal
            className="about-body mb-[1.1em] text-body leading-prose text-cream-2 last:mb-0"
          >
            {splitAccent(paragraph).map((seg, j) =>
              seg.accent ? (
                <em key={j} className="text-accent italic">
                  {seg.text}
                </em>
              ) : (
                seg.text
              ),
            )}
          </p>
        ))}
      </div>
    </section>
  );
}
