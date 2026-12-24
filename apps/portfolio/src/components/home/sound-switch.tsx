"use client";

import { useEffect } from "react";
import { PenMark } from "./pen-mark";
import {
  loadSounds,
  playSound,
  switchSound,
  useSoundOn,
  wakeSound,
} from "./sound";
import { whenIdle } from "./when-idle";

const GESTURES = ["pointerup", "keydown", "click"] as const;
const PRESSABLE = ".home a[href], .home button:not(.home__sound)";

export function SoundSwitch() {
  const isOn = useSoundOn();

  useEffect(() => {
    const cancel = whenIdle(() => void loadSounds());
    const handleClick = ({ target }: MouseEvent) => {
      if (target instanceof Element && target.closest(PRESSABLE)) {
        playSound("tap");
      }
    };

    GESTURES.forEach((gesture) =>
      document.addEventListener(gesture, wakeSound, { capture: true }),
    );
    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      cancel();
      GESTURES.forEach((gesture) =>
        document.removeEventListener(gesture, wakeSound, { capture: true }),
      );
      document.removeEventListener("click", handleClick, { capture: true });
    };
  }, []);

  const handleSwitch = () => {
    switchSound().catch(() => {});
  };

  return (
    <button
      type="button"
      className="home__sound"
      aria-label="Sound"
      aria-pressed={isOn}
      onClick={handleSwitch}
    >
      <PenMark id="sound-speaker" shape="speaker" />
      <span data-drawn={isOn}>
        <PenMark id="sound-waves" shape="waves" />
      </span>
      <span data-drawn={!isOn}>
        <PenMark id="sound-cross" shape="cross" />
      </span>
    </button>
  );
}
