"use client";

import {
  FacebookLogo,
  LinkedinLogo,
  RedditLogo,
  TwitterLogo,
} from "@phosphor-icons/react";
import { useShallow } from "zustand/shallow";
import { buttonClass } from "@zyncat/ui/button";
import { Dialog } from "@zyncat/ui/dialog";
import { TextField } from "@zyncat/ui/text-field";
import { CopyButton } from "@/components/ui/copy-button";
import useUIStore from "@/stores/UIStore";

const PLATFORMS = [
  {
    name: "Twitter",
    source: "twitter",
    Icon: TwitterLogo,
    endpoint: "https://twitter.com/intent/tweet",
    urlParam: "url",
    titleParam: "text",
  },
  {
    name: "Facebook",
    source: "facebook",
    Icon: FacebookLogo,
    endpoint: "https://www.facebook.com/sharer/sharer.php",
    urlParam: "u",
  },
  {
    name: "LinkedIn",
    source: "linkedin",
    Icon: LinkedinLogo,
    endpoint: "https://www.linkedin.com/sharing/share-offsite/",
    urlParam: "url",
  },
  {
    name: "Reddit",
    source: "reddit",
    Icon: RedditLogo,
    endpoint: "https://reddit.com/submit",
    urlParam: "url",
    titleParam: "title",
  },
];

function shareLink(
  { endpoint, source, urlParam, titleParam }: (typeof PLATFORMS)[number],
  url: string,
  title: string,
) {
  const params = new URLSearchParams({
    [urlParam]: `${url}?utm_source=${source}`,
  });
  if (titleParam && title) params.set(titleParam, title);
  return `${endpoint}?${params}`;
}

export default function BlogShareModal() {
  const { isOpen, data } = useUIStore(
    useShallow((state) => state.modals.blogShare),
  );
  const closeModal = useUIStore((state) => state.closeAllModals);
  const url = data?.url ?? "";
  const title = data?.title ?? "";

  return (
    <Dialog
      open={isOpen}
      onOpenChange={closeModal}
      title="Share this post"
      description={title}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <TextField
            className="flex-1"
            value={url}
            readOnly
            htmlProps={{
              "aria-label": "Link",
              onFocus: (e) => e.target.select(),
            }}
          />
          <CopyButton text={url} label="Copy" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {PLATFORMS.map((platform) => (
            <a
              key={platform.name}
              href={shareLink(platform, url, title)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass({ variant: "secondary", size: "lg" })}
            >
              <platform.Icon />
              {platform.name}
            </a>
          ))}
        </div>
      </div>
    </Dialog>
  );
}
