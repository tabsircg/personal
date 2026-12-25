import { PenMark } from "./pen-mark";

export function SoundSwitch() {
  return (
    <button
      type="button"
      className="home__sound"
      aria-label="Sound"
      aria-pressed="true"
    >
      <PenMark id="sound-speaker" shape="speaker" />
      <span className="home__waves" data-drawn="true">
        <PenMark id="sound-waves" shape="waves" />
      </span>
      <span className="home__cross" data-drawn="false">
        <PenMark id="sound-cross" shape="cross" />
      </span>
    </button>
  );
}
