"use client";

import { useState } from "react";
import { Plus } from "@phosphor-icons/react";
import { Button } from "@zyncat/ui/button";
import type { AnalyticsWebsite } from "@/actions/analyticsActions";
import { WebsiteDialog } from "@/components/analytics/WebsiteDialog";
import { WebsiteRow } from "@/components/analytics/WebsiteRow";
import { Blank, Blanks } from "@/components/blank";
import { PenMark, PenNote } from "@/components/pen/pen-mark";
import { PageHeader } from "@/components/ui/common/PageHeader";
import { useWebsites } from "@/hooks/useWebsites";

export default function AnalyticsPage() {
  const { data: websites, error, isLoading, mutate } = useWebsites();
  const [dialog, setDialog] = useState<{
    session: number;
    open: boolean;
    editing: AnalyticsWebsite | null;
  }>({ session: 0, open: false, editing: null });

  const openDialog = (editing: AnalyticsWebsite | null) =>
    setDialog(({ session }) => ({ session: session + 1, open: true, editing }));

  return (
    <>
      <PageHeader title="Sites">
        {websites && websites.length > 0 && (
          <Button onClick={() => openDialog(null)}>
            <Plus />
            Add a site
          </Button>
        )}
      </PageHeader>

      {isLoading && (
        <Blanks label="Loading your sites">
          {[0, 1].map((row) => (
            <div
              key={row}
              className="flex h-32 flex-col justify-center gap-4 border-t border-subtle"
            >
              <Blank w="18rem" h="2rem" />
              <Blank w="24rem" />
            </div>
          ))}
        </Blanks>
      )}

      {error && (
        <div className="flex flex-col items-start gap-4">
          <p className="text-secondary">
            Your sites didn’t load. They are still being counted.
          </p>
          <Button onClick={() => mutate()}>Try again</Button>
        </div>
      )}

      {websites?.length === 0 && (
        <div className="flex flex-col items-start gap-5 py-10">
          <p className="head text-title-lg">Count your first visitor</p>
          <p className="max-w-prose text-secondary">
            Add a site, paste one line into its pages, and visits show up here
            as they happen.
          </p>
          <div className="flex items-center gap-3">
            <Button onClick={() => openDialog(null)}>Add a site</Button>
            <PenMark shape="hook" width={44} delay={0.3} />
            <PenNote delay={0.6}>takes a minute</PenNote>
          </div>
        </div>
      )}

      {websites?.map((site, index) => (
        <WebsiteRow
          key={site.id}
          site={site}
          index={index}
          onEdit={() => openDialog(site)}
          onDeleted={() => mutate()}
        />
      ))}

      <WebsiteDialog
        key={dialog.session}
        open={dialog.open}
        onOpenChange={(open) => setDialog((current) => ({ ...current, open }))}
        editing={dialog.editing}
        onSuccess={() => mutate()}
      />
    </>
  );
}
