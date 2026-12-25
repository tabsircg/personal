import type { Heading } from "@/lib/outline";

interface TocProps {
  items: Heading[];
}

export function TocList({ items }: TocProps) {
  return (
    <ul>
      {items.map((item) => (
        <li>
          <a href={`#${item.id}`} data-heading={item.id}>
            {item.text}
          </a>
          {item.children.length ? <TocList items={item.children} /> : null}
        </li>
      ))}
    </ul>
  );
}
