import pen from "../../public/sounds/pen.mp3";
import tap from "../../public/sounds/tap.mp3";
import turnBackward from "../../public/sounds/turn-backward.mp3";
import turnForward from "../../public/sounds/turn-forward.mp3";

export type SoundName = "turn-forward" | "turn-backward" | "pen" | "tap";

const FILES: Record<SoundName, string> = {
  "turn-forward": turnForward,
  "turn-backward": turnBackward,
  pen,
  tap,
};
const STORAGE_KEY = "notebook-sound";
const DECODE_RATE = 44100;
const FADE_IN = 0.012;
const SWAY = 0.05;
const REST_AFTER_MS = 5000;
const UNNOTICED_MS = 40;

const LEVELS: Record<SoundName, number> = {
  "turn-forward": 0.4,
  "turn-backward": 0.38,
  pen: 0.16,
  tap: 0.3,
};

const clips = new Map<SoundName, AudioBuffer>();

let isOn: boolean | null = null;
let loading: Promise<unknown> | null = null;
let player: AudioContext | null = null;
let rest: ReturnType<typeof setTimeout> | undefined;

const readChoice = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
};

export const isSoundOn = () => (isOn ??= readChoice());

const loadClip = async (name: SoundName, decoder: BaseAudioContext) => {
  const response = await fetch(FILES[name]);
  if (!response.ok) return;
  clips.set(name, await decoder.decodeAudioData(await response.arrayBuffer()));
};

export const loadSounds = () => {
  if (!isSoundOn() || !("OfflineAudioContext" in window)) return;
  loading ??= (async () => {
    const decoder = new OfflineAudioContext(1, 1, DECODE_RATE);
    const names = Object.keys(LEVELS) as SoundName[];
    await Promise.allSettled(names.map((name) => loadClip(name, decoder)));
  })();
  return loading;
};

export const wakeSound = () => {
  if (!isSoundOn() || !("AudioContext" in window)) return;
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) {
    return;
  }
  player ??= new AudioContext({ latencyHint: "interactive" });
  if (player.state !== "running") player.resume().catch(() => {});
};

const start = (
  context: AudioContext,
  name: SoundName,
  clip: AudioBuffer,
  from: number,
) => {
  if (from >= clip.duration) return;
  const level = new GainNode(context, { gain: LEVELS[name] });
  if (from > 0) {
    const now = context.currentTime;
    level.gain.setValueAtTime(0, now);
    level.gain.linearRampToValueAtTime(LEVELS[name], now + FADE_IN);
  }
  const source = new AudioBufferSourceNode(context, {
    buffer: clip,
    playbackRate: 1 + (Math.random() - 0.5) * SWAY,
  });
  source.connect(level).connect(context.destination);
  source.start(0, from);

  clearTimeout(rest);
  rest = setTimeout(() => {
    context.suspend().catch(() => {});
  }, REST_AFTER_MS);
};

export const playSound = (name: SoundName, fromMs = 0) => {
  const clip = clips.get(name);
  const context = player;
  if (!clip || !context || !isSoundOn()) return;

  const asked = performance.now();
  context
    .resume()
    .then(() => {
      const late = performance.now() - asked;
      const missed = late > UNNOTICED_MS ? late : 0;
      if (isSoundOn()) start(context, name, clip, (fromMs + missed) / 1000);
    })
    .catch(() => {});
};

export const switchSound = async () => {
  isOn = !isSoundOn();
  try {
    localStorage.setItem(STORAGE_KEY, isOn ? "on" : "off");
  } catch {}

  if (!isOn) {
    await player?.suspend();
    return;
  }
  wakeSound();
  await loadSounds();
  playSound("pen");
};
