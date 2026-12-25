import { Outbound } from "@/components/home/outbound";

interface ShareProps {
  url: string;
  title: string;
}

export function Share({ url, title }: ShareProps) {
  const text = encodeURIComponent(`${title} - ${url}`);

  return (
    <ul className="share" aria-label="Share">
      <li>
        <button type="button" data-copy-link={url}>
          Copy link
        </button>
      </li>
      <li>
        <Outbound
          href={`https://twitter.com/intent/tweet?text=${text}`}
          target="_blank"
        >
          Share on X
        </Outbound>
      </li>
      <li>
        <Outbound
          href={`https://bsky.app/intent/compose?text=${text}`}
          target="_blank"
        >
          Share on Bluesky
        </Outbound>
      </li>
    </ul>
  );
}
