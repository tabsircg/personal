import type {
  BlockNode,
  CodeBlockNode,
  ImageNode,
  TableNode,
} from "@open-notion/serializers";
import { raw } from "hono/html";
import { DrawOnView } from "@/components/home/draw-on-view";
import { PenMark } from "@/components/home/pen-mark";
import { cssVars } from "@/lib/css-vars";
import { highlight } from "@/lib/highlight";
import { slugOf, textOf } from "@/lib/outline";
import { InlineText } from "./inline-text";

async function CodeSheet({ block }: { block: CodeBlockNode }) {
  const code = (block.content ?? []).map(({ text }) => text).join("");
  const { language } = block.attrs;
  return (
    <figure
      className="code"
      style={cssVars({ "--lines": code.split("\n").length })}
    >
      <figcaption>
        {language}
        <button type="button" data-copy-code>
          Copy
        </button>
      </figcaption>
      <pre>
        <code>{raw(await highlight(code, language))}</code>
      </pre>
    </figure>
  );
}

function Picture({ src, caption }: ImageNode["attrs"]) {
  return src ? (
    <figure className="post__picture">
      <img src={src} alt={caption ?? ""} loading="lazy" />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  ) : null;
}

function Table({ rows = [] }: { rows: TableNode["content"] }) {
  return (
    <table>
      <tbody>
        {rows.map(({ content: cells = [] }) => (
          <tr>
            {cells.map(({ type, attrs, content }) => {
              const Cell = type === "tableHeader" ? "th" : "td";
              return (
                <Cell colspan={attrs?.colspan} rowspan={attrs?.rowspan}>
                  <Flow blocks={content} />
                </Cell>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Flow({ blocks: [first, ...rest] = [] }: { blocks?: BlockNode[] }) {
  if (first?.type !== "paragraph") {
    return <Blocks blocks={first ? [first, ...rest] : []} />;
  }
  return (
    <>
      <InlineText nodes={first.content} />
      <Blocks blocks={rest} />
    </>
  );
}

const renderBlock = (block: BlockNode, index: number) => {
  switch (block.type) {
    case "paragraph":
      return block.content ? (
        <p>
          <InlineText nodes={block.content} />
        </p>
      ) : null;
    case "heading": {
      const Level = `h${block.attrs.level}` as const;
      return (
        <Level id={slugOf(textOf(block))}>
          <InlineText nodes={block.content} />
        </Level>
      );
    }
    case "blockquote":
      return (
        <DrawOnView className="home__quote">
          <PenMark id={`quote-${index}`} shape="bar" />
          <blockquote>
            <Blocks blocks={block.content} />
          </blockquote>
        </DrawOnView>
      );
    case "callout":
      return (
        <aside className="post__tip">
          <Blocks blocks={block.content} />
        </aside>
      );
    case "codeBlock":
      return <CodeSheet block={block} />;
    case "image":
      return <Picture {...block.attrs} />;
    case "horizontalRule":
      return <hr />;
    case "bulletList":
      return (
        <ul>
          {block.content?.map((item) => (
            <li>
              <Flow blocks={item.content} />
            </li>
          ))}
        </ul>
      );
    case "orderedList":
      return (
        <ol start={block.attrs.start}>
          {block.content?.map((item) => (
            <li>
              <Flow blocks={item.content} />
            </li>
          ))}
        </ol>
      );
    case "taskList":
      return (
        <ul>
          {block.content?.map((item) => (
            <li>
              <input type="checkbox" disabled checked={item.attrs.checked} />{" "}
              <Flow blocks={item.content} />
            </li>
          ))}
        </ul>
      );
    case "table":
      return <Table rows={block.content} />;
  }
};

function Blocks({ blocks = [] }: { blocks?: BlockNode[] }) {
  return <>{blocks.map(renderBlock)}</>;
}

export function PostBody({ blocks }: { blocks: BlockNode[] }) {
  return (
    <div className="prose">
      <Blocks blocks={blocks} />
    </div>
  );
}
