"use client";

import { useState } from "react";
import { Button } from "@zyncat/ui/button";
import { Select } from "@zyncat/ui/select";
import { TextField } from "@zyncat/ui/text-field";
import { type ConfigField } from "@/actions/configActions";
import { useConfigValues } from "./useConfigValues";

const ADD_NEW = "\0add";

export default function ConfigSelect({
  label,
  field,
  value,
  onChange,
}: {
  label: string;
  field: Exclude<ConfigField, "tags">;
  value: string;
  onChange: (value: string) => void;
}) {
  const { values, isLoading, create } = useConfigValues(field);
  const [draft, setDraft] = useState<string | null>(null);

  const submit = async () => {
    const name = draft?.trim();
    setDraft(null);
    if (!name) return;
    onChange(values.includes(name) ? name : await create(name));
  };

  if (draft !== null) {
    return (
      <div className="flex items-end gap-2">
        <TextField
          className="flex-1"
          label={`New ${label.toLowerCase()}`}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
            if (e.key === "Escape") {
              e.stopPropagation();
              setDraft(null);
            }
          }}
          htmlProps={{ autoFocus: true }}
        />
        <Button variant="secondary" onClick={submit}>
          {draft.trim() ? "Add" : "Back"}
        </Button>
      </div>
    );
  }

  const options =
    values.includes(value) || !value ? values : [value, ...values];

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-label">{label}</span>
      <Select
        ariaLabel={label}
        searchable
        searchPlaceholder={`Search ${label.toLowerCase()}`}
        loading={isLoading}
        value={value || null}
        onChange={(next) => (next === ADD_NEW ? setDraft("") : onChange(next))}
        options={[
          {
            label: "",
            options: options.map((option) => ({
              value: option,
              label: option,
            })),
          },
          {
            label: "",
            options: [
              { value: ADD_NEW, label: `Add a new ${label.toLowerCase()}` },
            ],
          },
        ]}
      />
    </div>
  );
}
