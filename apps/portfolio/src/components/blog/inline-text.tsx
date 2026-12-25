import type { AnyMark, InlineNode } from "@open-notion/serializers";
import type { Child } from "hono/jsx";

const withMark = (child: Child, mark: AnyMark) => {
  switch (mark.type) {
    case "bold":
      return <strong>{child}</strong>;
    case "italic":
      return <em>{child}</em>;
    case "strike":
      return <del>{child}</del>;
    case "underline":
      return <u>{child}</u>;
    case "code":
      return <code>{child}</code>;
    case "link": {
      const outbound = /^https?:/.test(mark.attrs.href)
        ? { target: "_blank", rel: "noreferrer" }
        : {};
      return (
        <a href={mark.attrs.href} {...outbound}>
          {child}
        </a>
      );
    }
    case "textStyle":
      return child;
  }
};

const emojiOf = (codes: string) =>
  String.fromCodePoint(...codes.split("-").map((code) => parseInt(code, 16)));

const renderInline = (node: InlineNode): Child => {
  switch (node.type) {
    case "text":
      return (node.marks ?? []).reduce(withMark, node.text);
    case "hardBreak":
      return <br />;
    case "emoji":
      return emojiOf(node.attrs.hexId);
  }
};

export function InlineText({ nodes = [] }: { nodes?: InlineNode[] }) {
  return <>{nodes.map(renderInline)}</>;
}
