import type { BlockNode, HeadingNode } from "@open-notion/serializers";

export interface Heading {
  id: string;
  text: string;
  depth: number;
  children: Heading[];
}

export const textOf = ({ content = [] }: HeadingNode) =>
  content.map((node) => (node.type === "text" ? node.text : "")).join("");

export const slugOf = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");

export const outlineOf = (blocks: BlockNode[]): Heading[] => {
  const outline: Heading[] = [];
  const open: Heading[] = [];
  blocks.forEach((block) => {
    if (block.type !== "heading") return;
    const text = textOf(block);
    const heading = {
      id: slugOf(text),
      text,
      depth: block.attrs.level,
      children: [],
    };
    while (open.length && open[open.length - 1].depth >= heading.depth) {
      open.pop();
    }
    (open.at(-1)?.children ?? outline).push(heading);
    open.push(heading);
  });
  return outline;
};
