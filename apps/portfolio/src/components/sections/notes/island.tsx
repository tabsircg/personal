"use client";

import { mountNotesPeel } from "@/toys/notes-peel";
import { useToy } from "@/toys/use-toy";

export function NotesIsland() {
  useToy(mountNotesPeel, { dogEar: "medium", showIndex: true }, "notes");
  return null;
}
