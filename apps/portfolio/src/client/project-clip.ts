import { wantsStillness, type Setup } from "./setup";

const VISIBLE_SHARE = 0.4;

const playClip = (clip: HTMLElement, signal: AbortSignal) => {
  const player = clip.querySelector("video");
  const toggle = clip.querySelector<HTMLElement>("[data-clip=play]");
  const sound = clip.querySelector<HTMLElement>("[data-clip=sound]");
  if (!player || !toggle) return;

  let isPausedByVisitor = wantsStillness();
  const play = () => player.play().catch(() => {});

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) player.pause();
      else if (!isPausedByVisitor) play();
    },
    { threshold: VISIBLE_SHARE },
  );
  observer.observe(player);
  signal.addEventListener("abort", () => observer.disconnect());

  player.addEventListener("play", () => {
    toggle.textContent = "Pause";
  });
  player.addEventListener("pause", () => {
    toggle.textContent = "Play";
  });
  toggle.addEventListener("click", () => {
    isPausedByVisitor = !player.paused;
    if (player.paused) play();
    else player.pause();
  });
  sound?.addEventListener("click", () => {
    player.muted = !player.muted;
    sound.textContent = player.muted ? "Turn sound on" : "Turn sound off";
    if (player.muted || !player.paused) return;
    isPausedByVisitor = false;
    play();
  });
};

export const playClips: Setup = (page, signal) =>
  page
    .querySelectorAll<HTMLElement>(".home__clip")
    .forEach((clip) => playClip(clip, signal));
