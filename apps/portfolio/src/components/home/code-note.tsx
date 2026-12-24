import type { CSSProperties } from "react";
import type { CodeSample } from "@/content/case-studies/types";

const INKS = [
  { ink: "pencil", pattern: /\/\/.*$/ },
  { ink: "red", pattern: /"[^"]*"|\b\d[\w.]*/ },
  { ink: "green", pattern: /\b(?:true|false|null)\b|--[\w-]+|:root/ },
  { ink: "blue", pattern: /\b(?:const|await|import|from|return)\b|\w+(?=\()/ },
];

const ANY_INK = new RegExp(
  INKS.map(({ pattern }) => `(${pattern.source})`).join("|"),
  "g",
);

const inkLine = (line: string) => {
  const parts: { text: string; ink?: string }[] = [];
  let read = 0;

  for (const match of line.matchAll(ANY_INK)) {
    parts.push({ text: line.slice(read, match.index) });
    const ink = INKS.findIndex((_, index) => match[index + 1] !== undefined);
    parts.push({ text: match[0], ink: INKS[ink].ink });
    read = match.index + match[0].length;
  }
  return [...parts, { text: line.slice(read) }].filter(({ text }) => text);
};

interface CodeNoteProps {
  sample: CodeSample;
}

export function CodeNote({ sample }: CodeNoteProps) {
  const { file, lines, wrong } = sample;

  return (
    <figure
      className="code"
      style={{ "--lines": lines.length } as CSSProperties}
    >
      <figcaption>{file}</figcaption>
      <pre tabIndex={0} aria-label={`Code from ${file}`}>
        <code>
          {lines.map((line, index) => {
            const isWrong = wrong !== undefined && line.startsWith(wrong);
            const rest = isWrong ? line.slice(wrong.length) : line;

            return (
              <span className="code__line" key={index}>
                {isWrong ? <span className="code__wrong">{wrong}</span> : null}
                {inkLine(rest).map((part, position) => (
                  <span
                    key={position}
                    className={part.ink ? `code__${part.ink}` : undefined}
                  >
                    {part.text}
                  </span>
                ))}
                {"\n"}
              </span>
            );
          })}
        </code>
      </pre>
    </figure>
  );
}
