"use client";

import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import { useShallow } from "zustand/react/shallow";
import { Button } from "@zyncat/ui/button";
import { Dropdown } from "@zyncat/ui/dropdown";
import { toast } from "@zyncat/ui/toast-store";
import { deleteFunnel } from "@/actions/funnelActions";
import { Blank, Blanks } from "@/components/blank";
import { PenMark, PenNote } from "@/components/pen/pen-mark";
import type {
  FunnelDefinition,
  FunnelStep,
  FunnelStepData,
} from "@/lib/analyticsTypes";
import { cn } from "@/lib/utils";
import { useAnalyticsStore } from "@/stores/analyticsStore";
import useUIStore from "@/stores/UIStore";
import { FunnelDialog } from "./FunnelDialog";
import { FunnelRiver } from "./FunnelRiver";

export interface RiverStep extends FunnelStepData {
  name: string;
  kind: FunnelStep["type"];
}

export function FunnelTab() {
  const { funnels, funnelsLoading, activeFunnelId, funnel, funnelLoading } =
    useAnalyticsStore(
      useShallow((s) => ({
        funnels: s.funnels,
        funnelsLoading: s.funnelsLoading,
        activeFunnelId: s.activeFunnelId,
        funnel: s.funnel,
        funnelLoading: s.funnelLoading,
      })),
    );
  const websiteId = useAnalyticsStore((s) => s.websiteId);
  const { setActiveFunnel, reloadFunnels } = useAnalyticsStore.getState();

  const [dialog, setDialog] = useState<{
    session: number;
    open: boolean;
    editing: FunnelDefinition | null;
  }>({ session: 0, open: false, editing: null });

  const openDialog = (editing: FunnelDefinition | null) =>
    setDialog(({ session }) => ({ session: session + 1, open: true, editing }));

  const confirmDelete = ({ id, name }: FunnelDefinition) =>
    useUIStore.getState().openModal("confirmation", {
      data: {
        title: `Delete ${name}?`,
        message:
          "Its steps are removed for good. The events you collected stay.",
        confirmText: "Delete funnel",
        danger: true,
        onConfirm: async () => {
          const res = await deleteFunnel(id);
          if (res.status === "error") {
            toast.error(res.message);
            return;
          }
          toast.success(`${name} deleted`);
          reloadFunnels();
        },
      },
    });

  const funnelDialog = websiteId && (
    <FunnelDialog
      key={dialog.session}
      open={dialog.open}
      onOpenChange={(open) => setDialog((current) => ({ ...current, open }))}
      websiteId={websiteId}
      editing={dialog.editing}
      onSuccess={reloadFunnels}
    />
  );

  if (funnels === null || (funnelsLoading && funnels.length === 0)) {
    return (
      <Blanks label="Loading funnels" className="h-96 pt-6">
        <Blank box h="100%" />
      </Blanks>
    );
  }

  if (funnels.length === 0) {
    return (
      <div className="flex flex-col items-start gap-5 py-12">
        <p className="head text-title-lg">See where people stop</p>
        <p className="max-w-prose text-secondary">
          Line up the pages and goals you expect a visitor to pass, in order.
        </p>
        <div className="flex items-center gap-3">
          <Button onClick={() => openDialog(null)}>Create a funnel</Button>
          <PenMark shape="hook" width={44} delay={0.3} />
          <PenNote delay={0.6}>two steps is enough</PenNote>
        </div>
        {funnelDialog}
      </div>
    );
  }

  const active = funnels.find((f) => f.id === activeFunnelId) ?? funnels[0];
  const steps: RiverStep[] = (funnel?.data ?? []).map((step, i) => ({
    ...step,
    name: funnel.funnel.steps[i]?.name ?? step.label,
    kind: funnel.funnel.steps[i]?.type ?? "goal",
  }));

  return (
    <div className="pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
        <p className="head text-heading">
          {(funnel?.metrics.overallConversionRate ?? 0).toFixed(1)}% finish{" "}
          {active.name}
        </p>
        <Dropdown
          align="end"
          ariaLabel="Funnels"
          trigger={
            <Button variant="secondary" size="sm">
              {active.name}
              <CaretDown size={14} />
            </Button>
          }
          items={[
            {
              label: "Funnels",
              items: funnels.map((f) => ({
                id: f.id,
                label: f.name,
                selected: f.id === active.id,
                onSelect: () => setActiveFunnel(f.id),
              })),
            },
            {
              label: active.name,
              items: [
                {
                  id: "edit",
                  label: "Edit",
                  onSelect: () => openDialog(active),
                },
                {
                  id: "delete",
                  label: "Delete",
                  danger: true,
                  onSelect: () => confirmDelete(active),
                },
              ],
            },
            {
              items: [
                {
                  id: "create",
                  label: "New funnel",
                  onSelect: () => openDialog(null),
                },
              ],
            },
          ]}
        />
      </div>

      {steps.length > 0 ? (
        <div className={cn(funnelLoading && "is-stale")}>
          <div className="hidden h-96 md:block">
            <FunnelRiver steps={steps} />
          </div>
          <FunnelLadder steps={steps} />
        </div>
      ) : funnelLoading ? (
        <Blanks label="Loading the funnel" className="h-96">
          <Blank box h="100%" />
        </Blanks>
      ) : (
        <p className="py-10 text-secondary">Nothing here in this period.</p>
      )}
      {funnelDialog}
    </div>
  );
}

function FunnelLadder({ steps }: { steps: RiverStep[] }) {
  const max = Math.max(1, ...steps.map((step) => step.value));
  return (
    <ol className="md:hidden">
      {steps.map((step, i) => (
        <li key={step.id} className="ledger-row">
          <span className="min-w-0 flex-1 truncate">{step.name}</span>
          {i > 0 && (
            <span className="text-caption text-muted tnum">
              {step.dropoffFromPrevious < 0 ? "+" : "−"}
              {Math.abs(step.dropoffFromPrevious).toFixed(1)}%
            </span>
          )}
          <span className="ledger-figure font-medium text-strong tnum">
            {step.value.toLocaleString()}
          </span>
          <span
            aria-hidden
            className="row-meter"
            style={{ transform: `scaleX(${step.value / max})` }}
          >
            <span className="flex-1 bg-accent" />
          </span>
        </li>
      ))}
    </ol>
  );
}
