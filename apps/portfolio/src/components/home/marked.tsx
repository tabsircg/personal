const KEY_WORDS = /\*\*(.+?)\*\*/g;

interface MarkedProps {
  text: string;
}

export const withoutMarks = (text: string) => text.replace(KEY_WORDS, "$1");

export function Marked({ text }: MarkedProps) {
  return text
    .split(KEY_WORDS)
    .map((part, index) =>
      index % 2 ? <strong key={index}>{part}</strong> : part,
    );
}
