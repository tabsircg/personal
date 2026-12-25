"use client";

import { useMemo, useState } from "react";
import { Plus, Trash } from "@phosphor-icons/react";
import { Dialog } from "@zyncat/ui/dialog";
import { TextField } from "@zyncat/ui/text-field";
import { Button } from "@zyncat/ui/button";
import { Select, type SelectOption } from "@zyncat/ui/select";
import { toast } from "@zyncat/ui/toast-store";
import { createFunnel, updateFunnel } from "@/actions/funnelActions";
import { cn } from "@/lib/utils";
import { useGoalList } from "../useGoalList";
import type {
  FunnelDefinition,
  FunnelStep,
  FunnelStepMatch,
} from "@/lib/analyticsTypes";

const MAX_STEPS = 8;

const TYPE_OPTIONS = [
  {
    value: "pageview",
    label: "Pageview",
    description: "Visitor reached a URL",
  },
  { value: "goal", label: "Goal", description: "Visitor fired a custom event" },
];

const MATCH_OPTIONS: { value: FunnelStepMatch; label: string }[] = [
  { value: "equals", label: "Equals" },
  { value: "contains", label: "Contains" },
  { value: "startsWith", label: "Starts with" },
  { value: "endsWith", label: "Ends with" },
];

interface DraftStep {
  id: string;
  name: string;
  type: "pageview" | "goal";
  url: string;
  urlMatchType: FunnelStepMatch;
  goalName: string;
}

function emptyStep(): DraftStep {
  return {
    id: crypto.randomUUID(),
    name: "",
    type: "pageview",
    url: "",
    urlMatchType: "equals",
    goalName: "",
  };
}

function toDraft(step: FunnelStep): DraftStep {
  return {
    id: step.id,
    name: step.name,
    type: step.type,
    url: step.type === "pageview" ? step.url : "",
    urlMatchType: step.type === "pageview" ? step.urlMatchType : "equals",
    goalName: step.type === "goal" ? step.goalName : "",
  };
}

function toStep(draft: DraftStep): FunnelStep {
  const base = {
    id: draft.id,
    name: draft.name.trim(),
    goalCompletionType: "completed" as const,
  };
  return draft.type === "pageview"
    ? {
        ...base,
        type: "pageview",
        url: draft.url.trim(),
        urlMatchType: draft.urlMatchType,
      }
    : { ...base, type: "goal", goalName: draft.goalName.trim() };
}

function stepComplete(draft: DraftStep): boolean {
  if (!draft.name.trim()) return false;
  return draft.type === "pageview"
    ? draft.url.trim().length > 0
    : draft.goalName.trim().length > 0;
}

interface FunnelDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  websiteId: string;
  editing: FunnelDefinition | null;
  onSuccess: (funnelId: string) => void;
}

export function FunnelDialog({
  open,
  onOpenChange,
  websiteId,
  editing,
  onSuccess,
}: FunnelDialogProps) {
  const [name, setName] = useState(editing?.name ?? "");
  const [steps, setSteps] = useState<DraftStep[]>(
    () => editing?.steps.map(toDraft) ?? [emptyStep(), emptyStep()],
  );
  const [saving, setSaving] = useState(false);
  const goalList = useGoalList();

  const goalOptions = useMemo<SelectOption[]>(
    () => goalList.map(({ name, label }) => ({ value: name, label })),
    [goalList],
  );

  const optionsFor = (goalName: string): SelectOption[] =>
    !goalName || goalOptions.some((o) => o.value === goalName)
      ? goalOptions
      : [...goalOptions, { value: goalName, label: goalName }];

  const patchStep = (id: string, patch: Partial<DraftStep>) =>
    setSteps((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));

  const removeStep = (id: string) =>
    setSteps((prev) => prev.filter((s) => s.id !== id));

  const addStep = () =>
    setSteps((prev) =>
      prev.length >= MAX_STEPS ? prev : [...prev, emptyStep()],
    );

  const canSubmit =
    name.trim().length > 0 && steps.length > 0 && steps.every(stepComplete);

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setSaving(true);

    const payload = { name: name.trim(), steps: steps.map(toStep) };
    const res = editing
      ? await updateFunnel(editing.id, payload)
      : await createFunnel({ websiteId, ...payload });

    setSaving(false);

    if (res.status === "error") {
      toast.error(res.message);
      return;
    }

    toast.success(
      editing ? `"${name.trim()}" updated` : `"${name.trim()}" created`,
    );
    onOpenChange(false);
    onSuccess(res.data.id);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={editing ? "Edit funnel" : "New funnel"}
      description="The steps you expect a visitor to take, in order."
      size="lg"
      footer={(close) => (
        <>
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} loading={saving} disabled={!canSubmit}>
            {editing ? "Save" : "Create funnel"}
          </Button>
        </>
      )}
    >
      <TextField
        id="funnel-name"
        label="Name"
        placeholder="Signup flow"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <ol className="mt-4">
        {steps.map((step, i) => (
          <li key={step.id} className="border-t border-subtle py-5">
            <div className="flex items-center justify-between pb-2">
              <span className="head text-heading">Step {i + 1}</span>
              <Button
                variant="ghost"
                size="sm"
                iconOnly
                aria-label={`Remove step ${i + 1}`}
                disabled={steps.length <= 1}
                onClick={() => removeStep(step.id)}
              >
                <Trash />
              </Button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <TextField
                label="Label"
                placeholder="Visits pricing"
                value={step.name}
                onChange={(e) => patchStep(step.id, { name: e.target.value })}
              />
              <Field label="Type">
                <Select
                  ariaLabel={`Step ${i + 1} type`}
                  options={TYPE_OPTIONS}
                  value={step.type}
                  onChange={(value) =>
                    patchStep(step.id, {
                      type: value === "goal" ? "goal" : "pageview",
                    })
                  }
                />
              </Field>
              {step.type === "pageview" ? (
                <>
                  <TextField
                    label="URL"
                    placeholder="/pricing"
                    value={step.url}
                    onChange={(e) =>
                      patchStep(step.id, { url: e.target.value })
                    }
                  />
                  <Field label="Match">
                    <Select
                      ariaLabel={`Step ${i + 1} URL match`}
                      options={MATCH_OPTIONS}
                      value={step.urlMatchType}
                      onChange={(value) => {
                        const match = MATCH_OPTIONS.find(
                          (option) => option.value === value,
                        );
                        if (match)
                          patchStep(step.id, { urlMatchType: match.value });
                      }}
                    />
                  </Field>
                </>
              ) : (
                <Field label="Goal" className="sm:col-span-2">
                  <Select
                    ariaLabel={`Step ${i + 1} goal`}
                    searchable
                    searchPlaceholder="Search goals"
                    placeholder="Choose a goal"
                    options={optionsFor(step.goalName)}
                    value={step.goalName || null}
                    onChange={(goalName) => patchStep(step.id, { goalName })}
                  />
                </Field>
              )}
            </div>
          </li>
        ))}
      </ol>
      <Button
        variant="secondary"
        onClick={addStep}
        disabled={steps.length >= MAX_STEPS}
      >
        <Plus />
        {steps.length >= MAX_STEPS
          ? `${MAX_STEPS} steps is the most`
          : "Add step"}
      </Button>
    </Dialog>
  );
}

function Field({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-label">{label}</span>
      {children}
    </div>
  );
}
