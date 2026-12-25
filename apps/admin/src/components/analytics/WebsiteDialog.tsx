"use client";

import { useState } from "react";
import { Dialog } from "@zyncat/ui/dialog";
import { TextField } from "@zyncat/ui/text-field";
import { Button } from "@zyncat/ui/button";
import { Tag, TagGroup } from "@zyncat/ui/tag";
import { toast } from "@zyncat/ui/toast-store";
import {
  addAnalyticsWebsite,
  updateAnalyticsWebsite,
  type AnalyticsWebsite,
} from "@/actions/analyticsActions";

interface WebsiteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editing: AnalyticsWebsite | null;
  onSuccess: () => void;
}

function toOrigin(raw: string): string | null {
  try {
    return new URL(raw.includes("://") ? raw : `https://${raw}`).origin;
  } catch {
    return null;
  }
}

export function WebsiteDialog({
  open,
  onOpenChange,
  editing,
  onSuccess,
}: WebsiteDialogProps) {
  const [name, setName] = useState(editing?.name ?? "");
  const [originInput, setOriginInput] = useState("");
  const [origins, setOrigins] = useState<string[]>(editing?.origins ?? []);
  const [saving, setSaving] = useState(false);
  const [originError, setOriginError] = useState<string | null>(null);
  const [restrictedKey, setRestrictedKey] = useState("");

  const commitOrigin = () => {
    const raw = originInput.trim();
    if (!raw) return;

    const origin = raw === "*" ? raw : toOrigin(raw);
    if (!origin) {
      setOriginError("That isn’t an address. Try example.com.");
      return;
    }
    if (origins.includes(origin)) {
      setOriginError("Already added");
      return;
    }
    setOrigins([...origins, origin]);
    setOriginInput("");
    setOriginError(null);
  };

  const removeOrigin = (origin: string) => {
    setOrigins((prev) => prev.filter((o) => o !== origin));
  };

  const canSubmit = name.trim().length > 0 && origins.length > 0;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setSaving(true);

    const key = restrictedKey.trim();
    const res = editing
      ? await updateAnalyticsWebsite(editing.id, {
          name: name.trim(),
          origins,
          ...(key ? { restrictedKey: key } : {}),
        })
      : await addAnalyticsWebsite({
          name: name.trim(),
          origins,
          ...(key ? { restrictedKey: key } : {}),
        });

    setSaving(false);

    if (res.status === "error") {
      toast.error(res.message);
      return;
    }

    toast.success(editing ? `${name.trim()} saved` : `${name.trim()} added`);
    onOpenChange(false);
    onSuccess();
  };

  const stripeKeyEnd = editing?.stripe?.restrictedKeyLast4;

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={editing ? `Edit ${editing.name}` : "Add a site"}
      size="md"
      footer={(close) => (
        <>
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} loading={saving} disabled={!canSubmit}>
            {editing ? "Save" : "Add site"}
          </Button>
        </>
      )}
    >
      <div className="flex flex-col gap-5">
        <TextField
          id="ws-name"
          label="Name"
          placeholder="My portfolio"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <div className="flex flex-col gap-3">
          <TextField
            id="ws-origin"
            label="Addresses it runs on"
            helper="Press Enter to add each one. Use * to allow any site."
            placeholder="example.com"
            value={originInput}
            onChange={(e) => {
              setOriginInput(e.target.value);
              setOriginError(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                commitOrigin();
              }
            }}
            error={originError ?? undefined}
          />
          {originInput.trim() && (
            <Button
              variant="secondary"
              size="sm"
              className="self-start"
              onClick={commitOrigin}
            >
              Add {originInput.trim()}
            </Button>
          )}
          <TagGroup ariaLabel="Addresses">
            {origins.map((origin) => (
              <Tag key={origin} onRemove={() => removeOrigin(origin)}>
                {origin}
              </Tag>
            ))}
          </TagGroup>
        </div>

        <TextField
          id="ws-stripe-rk"
          type="password"
          label="Stripe restricted key"
          optional
          helper={
            editing?.stripe?.configured
              ? `Connected${stripeKeyEnd ? ` with the key ending ${stripeKeyEnd}` : ""}. A new key sets the webhook up again. Leave it empty to keep this one.`
              : "Adds revenue. The key needs write access to webhook endpoints; the webhook is made for you."
          }
          placeholder="rk_live_…"
          value={restrictedKey}
          onChange={(e) => setRestrictedKey(e.target.value)}
        />
      </div>
    </Dialog>
  );
}
