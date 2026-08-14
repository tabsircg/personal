"use client";

import { mountNotesPeel } from "@/toys/notes-peel";
import { useToy } from "@/toys/use-toy";

export function NotesIsland() {
  useToy(mountNotesPeel, { dogEar: "large", showIndex: true }, "notes");
  return null;
}
