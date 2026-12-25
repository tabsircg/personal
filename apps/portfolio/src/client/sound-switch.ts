import {
  isSoundOn,
  loadSounds,
  playSound,
  switchSound,
  wakeSound,
} from "./sound";
import { whenIdle } from "./when-idle";

const GESTURES = ["pointerup", "keydown", "click"] as const;
const PRESSABLE = ".home a[href], .home button:not(.home__sound)";

const showChoice = (button: HTMLElement) => {
  const isOn = isSoundOn();
  button.setAttribute("aria-pressed", String(isOn));
  button
    .querySelector(".home__waves")
    ?.setAttribute("data-drawn", String(isOn));
  button
    .querySelector(".home__cross")
    ?.setAttribute("data-drawn", String(!isOn));
};

export const startSoundSwitch = () => {
  const button = document.querySelector<HTMLElement>(".home__sound");
  if (!button) return;

  showChoice(button);
  whenIdle(() => void loadSounds());
  GESTURES.forEach((gesture) =>
    document.addEventListener(gesture, wakeSound, { capture: true }),
  );
  document.addEventListener(
    "click",
    ({ target }) => {
      if (target instanceof Element && target.closest(PRESSABLE)) {
        playSound("tap");
      }
    },
    { capture: true },
  );
  button.addEventListener("click", () => {
    switchSound().catch(() => {});
    showChoice(button);
  });
};
