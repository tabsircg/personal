"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { CaretDown, DotsThree } from "@phosphor-icons/react";
import { Button } from "@zyncat/ui/button";
import { Collapse } from "@zyncat/ui/collapse";
import { Dropdown } from "@zyncat/ui/dropdown";
import { TabPanel, Tabs } from "@zyncat/ui/tabs";
import { toast } from "@zyncat/ui/toast-store";
import {
  deleteAnalyticsWebsite,
  type AnalyticsWebsite,
} from "@/actions/analyticsActions";
import { CopyButton } from "@/components/ui/copy-button";
import { routes } from "@/config/routes";
import { cn } from "@/lib/utils";
import useUIStore from "@/stores/UIStore";

function trackedDomain(origins: string[]): string {
  const explicit = origins.find((origin) => origin !== "*");
  if (!explicit) return "yourdomain.com";
  try {
    return new URL(explicit).hostname;
  } catch {
    return explicit;
  }
}

const describeOrigins = (origins: string[]) =>
  origins
    .map((origin) =>
      origin === "*" ? "any site" : origin.replace(/^https?:\/\//, ""),
    )
    .join(", ");

export function WebsiteRow({
  site,
  index,
  onEdit,
  onDeleted,
}: {
  site: AnalyticsWebsite;
  index: number;
  onEdit: () => void;
  onDeleted: () => void;
}) {
  const [showsSetup, setShowsSetup] = useState(false);

  const confirmDelete = () =>
    useUIStore.getState().openModal("confirmation", {
      data: {
        title: `Delete ${site.name}?`,
        message: "It stops being counted and leaves this list.",
        confirmText: "Delete site",
        danger: true,
        onConfirm: async () => {
          const res = await deleteAnalyticsWebsite(site.id);
          if (res.status === "error") {
            toast.error(res.message);
            return;
          }
          toast.success(`${site.name} deleted`);
          onDeleted();
        },
      },
    });

  return (
    <article
      className="rise border-t border-subtle py-6"
      style={{ "--rise": index } as CSSProperties}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <Link
            href={routes.analyticsWebsite(site.id)}
            className="block truncate head text-display transition-colors duration-base hover:text-accent"
          >
            {site.name}
          </Link>
          <p className="truncate text-secondary">
            {describeOrigins(site.origins)}
            {site.createdAt &&
              `, since ${new Date(site.createdAt).toLocaleDateString(undefined, { month: "long", year: "numeric" })}`}
          </p>
        </div>
        <div className="flex items-center gap-1 max-sm:-ml-4">
          <Button
            variant="ghost"
            aria-expanded={showsSetup}
            onClick={() => setShowsSetup(!showsSetup)}
          >
            Setup
            <CaretDown
              size={14}
              className={cn(
                "transition-transform duration-base",
                showsSetup && "rotate-180",
              )}
            />
          </Button>
          <Dropdown
            align="end"
            ariaLabel={`Actions for ${site.name}`}
            trigger={
              <Button
                variant="ghost"
                iconOnly
                aria-label={`Actions for ${site.name}`}
              >
                <DotsThree weight="bold" />
              </Button>
            }
            items={[
              { id: "edit", label: "Edit", onSelect: onEdit },
              {
                id: "delete",
                label: "Delete",
                danger: true,
                onSelect: confirmDelete,
              },
            ]}
          />
        </div>
      </div>
      <Collapse open={showsSetup}>
        <Setup site={site} />
      </Collapse>
    </article>
  );
}

function Setup({ site }: { site: AnalyticsWebsite }) {
  const [format, setFormat] = useState("script");
  const [dir, setDir] = useState<1 | -1>(1);
  const domain = trackedDomain(site.origins);

  const snippet =
    format === "script"
      ? `<script defer src="https://unpkg.com/@tabsircg/analytics@1/dist/cgd.js" data-website-id="${site.id}" data-domain="${domain}"></script>`
      : `import { init } from '@tabsircg/analytics/sdk'

init({ websiteId: '${site.id}', domain: '${domain}' })`;

  return (
    <div className="flex flex-col gap-4 pt-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Tabs
          variant="pill"
          size="sm"
          name={`setup-${site.id}`}
          ariaLabel="How to install"
          items={[
            { value: "script", label: "Script tag" },
            { value: "sdk", label: "npm package" },
          ]}
          value={format}
          onChange={(value, direction) => {
            setFormat(value);
            setDir(direction);
          }}
        />
        <div className="flex">
          <CopyButton text={site.id} label="Copy ID" />
          <CopyButton text={snippet} label="Copy code" />
        </div>
      </div>
      <TabPanel tab={format} name={`setup-${site.id}`} dir={dir}>
        <pre className="snippet">{snippet}</pre>
      </TabPanel>
      <p className="text-caption break-all text-secondary">Site ID {site.id}</p>
    </div>
  );
}
