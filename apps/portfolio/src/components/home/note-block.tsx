import type { NoteBlock as Block, Picture } from "@/content/case-studies/types";
import { CodeNote } from "./code-note";
import { DrawOnView } from "./draw-on-view";
import { Marked } from "./marked";
import { PenMark } from "./pen-mark";
import { ProjectClip } from "./project-clip";
import { cssVars } from "@/lib/css-vars";

interface NoteBlockProps {
  id: string;
  block: Block;
}

const ratioOf = ({ width, height }: Picture) =>
  cssVars({ "--ratio": height / width });

export function NoteBlock({ id, block }: NoteBlockProps) {
  switch (block.kind) {
    case "text":
      return (
        <p>
          <Marked text={block.text} />
        </p>
      );

    case "points":
      return (
        <ul className="note__points">
          {block.points.map((point) => (
            <li>
              <strong>{point.lead}</strong> {point.text}
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className="note__steps">
          {block.steps.map((step, index) => (
            <li>
              <PenMark id={`${id}-step-${index}`} shape="ring" />
              <strong>{step.name}</strong> <span>{step.note}</span>
            </li>
          ))}
        </ol>
      );

    case "table":
      return (
        <table className="note__table">
          <thead>
            <tr>
              {block.head.map((cell) => (
                <th scope="col">{cell}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map(([need, ...cells]) => (
              <tr>
                <th scope="row">{need}</th>
                {cells.map((cell, index) => (
                  <td>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );

    case "code":
      return <CodeNote sample={block.sample} />;

    case "picture":
      return (
        <figure className="note__figure">
          <div className="note__picture" style={ratioOf(block.picture)}>
            <img
              src={block.picture.src}
              alt={block.picture.alt}
              width={block.picture.width}
              height={block.picture.height}
              loading="lazy"
            />
          </div>
          <figcaption>{block.caption}</figcaption>
        </figure>
      );

    case "phones":
      return (
        <figure className="note__figure">
          <div className="note__phones" style={ratioOf(block.pictures[0])}>
            {block.pictures.map((picture) => (
              <img
                src={picture.src}
                alt={picture.alt}
                width={picture.width}
                height={picture.height}
                loading="lazy"
              />
            ))}
          </div>
          <figcaption>{block.caption}</figcaption>
        </figure>
      );

    case "clip":
      return (
        <figure className="note__figure">
          <ProjectClip clip={block.clip} />
          <figcaption>{block.caption}</figcaption>
        </figure>
      );

    case "quote":
      return (
        <figure className="home__client">
          <DrawOnView className="home__quote">
            <PenMark id={`${id}-bar`} shape="bar" />
            <blockquote>{`"${block.text}"`}</blockquote>
          </DrawOnView>
          <figcaption>{block.by}</figcaption>
        </figure>
      );
  }
}
