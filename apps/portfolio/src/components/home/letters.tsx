import { cssVars } from "@/lib/css-vars";

const HARD_SPACE = "\u00a0";

interface LettersProps {
  text: string;
  startIndex?: number;
}

export function Letters({ text, startIndex = 0 }: LettersProps) {
  return Array.from(text, (character, index) => {
    const letter = character === " " ? HARD_SPACE : character;

    return (
      <span
        className="home__letter"
        data-letter={letter}
        style={cssVars({ "--index": startIndex + index })}
      >
        <span>{letter}</span>
      </span>
    );
  });
}
