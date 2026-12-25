"use client";

import { useState } from "react";
import { Button } from "@zyncat/ui/button";
import { Combobox } from "@zyncat/ui/combobox";
import { Tag, TagGroup } from "@zyncat/ui/tag";
import { TextField } from "@zyncat/ui/text-field";
import { useBlogEditorStore } from "@/stores/BlogEditorStore";
import { pendingTags } from "./suggestions";
import { useConfigValues } from "./useConfigValues";

export default function TagsSection({
  suggested,
  onSuggestedChange,
}: {
  suggested: string[] | undefined;
  onSuggestedChange: (tags: string[]) => void;
}) {
  const tags = useBlogEditorStore((s) => s.blogFormData.tags);
  const { addTag, removeTag } = useBlogEditorStore.getState();
  const { values, create } = useConfigValues("tags");
  const [search, setSearch] = useState("");

  const name = search.trim().toLowerCase();
  const isNew = name !== "" && !values.includes(name) && !tags.includes(name);
  const { additions, removals } = pendingTags(suggested, tags);

  const add = async () => {
    if (!name) return;
    setSearch("");
    addTag(name);
    if (isNew) await create(name);
  };

  return (
    <div className="flex flex-col gap-3">
      <Combobox
        ariaLabel="Tags"
        options={values
          .filter((tag) => !tags.includes(tag))
          .map((tag) => ({ value: tag, label: tag }))}
        insert={() => ""}
        onSelect={addTag}
      >
        <TextField
          label="Tags"
          placeholder="Pick one or type a new one"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") add();
          }}
        />
      </Combobox>
      {isNew && (
        <Button
          variant="secondary"
          size="sm"
          className="self-start"
          onClick={add}
        >
          Create {name}
        </Button>
      )}
      <TagGroup ariaLabel="Tags on this post">
        {tags.map((tag) => (
          <Tag key={tag} onRemove={() => removeTag(tag)}>
            {tag}
          </Tag>
        ))}
      </TagGroup>

      {additions.map((tag) => (
        <TagSuggestion
          key={tag}
          text={`Add ${tag}`}
          onUse={() => addTag(tag)}
          onSkip={() =>
            onSuggestedChange((suggested ?? []).filter((t) => t !== tag))
          }
        />
      ))}
      {removals.map((tag) => (
        <TagSuggestion
          key={tag}
          text={`Remove ${tag}`}
          onUse={() => removeTag(tag)}
          onSkip={() => onSuggestedChange([...(suggested ?? []), tag])}
        />
      ))}
    </div>
  );
}

function TagSuggestion({
  text,
  onUse,
  onSkip,
}: {
  text: string;
  onUse: () => void;
  onSkip: () => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-strong">{text}</span>
      <div className="flex">
        <Button variant="ghost" size="sm" onClick={onSkip}>
          Skip
        </Button>
        <Button variant="secondary" size="sm" onClick={onUse}>
          Use this
        </Button>
      </div>
    </div>
  );
}
