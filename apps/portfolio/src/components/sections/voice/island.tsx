"use client";

import { useToy } from "@/toys/use-toy";

const loadVoiceDeck = () =>
  import("@/toys/voice-deck").then((toy) => toy.mountVoiceDeck);

type Props = {
  previewCount: number;
  autoAdvance: boolean;
  oblique: number;
};

export function VoiceIsland(props: Props) {
  useToy(loadVoiceDeck, props, "voice");
  return null;
}
