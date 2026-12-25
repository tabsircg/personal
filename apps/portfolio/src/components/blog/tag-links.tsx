import { PenMark } from "@/components/home/pen-mark";
import { TurnLink } from "@/components/home/turn-link";

export const tagPath = (tag: string) => `/blog/tag/${encodeURIComponent(tag)}`;

interface TagLinksProps {
  tags: string[];
  active?: string;
}

export function TagLinks({ tags, active }: TagLinksProps) {
  return (
    <ul className="tags">
      {tags.map((tag) => (
        <li>
          <TurnLink
            href={tag === "all" ? "/blog" : tagPath(tag)}
            aria-current={tag === active ? "page" : undefined}
          >
            #{tag}
            {tag === active ? <PenMark id="tag-active" shape="dash" /> : null}
          </TurnLink>
        </li>
      ))}
    </ul>
  );
}
