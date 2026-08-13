"use client";

import { mountVoiceDeck } from "@/toys/voice-deck";
import { useToy } from "@/toys/use-toy";

type Props = {
  previewCount: number;
  autoAdvance: boolean;
  oblique: number;
};

export function VoiceIsland(props: Props) {
  useToy(mountVoiceDeck, props, "voice");
  return null;
}
