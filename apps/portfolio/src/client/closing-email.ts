import { copyText } from "./copy-text";
import { clamp, onScroll, wantsStillness, type Setup } from "./setup";

const THIN_WEIGHT = 200;
const FULL_WEIGHT = 900;
const SWEEP_WIDTH = 0.5;
const FINISH_AT = 0.96;
const LOOP_STARTS_AT = 0.35;
const COPIED_FOR_MS = 1600;

const weighOnScroll = (line: HTMLElement, signal: AbortSignal) => {
  const letters = Array.from(
    line.querySelectorAll<HTMLElement>(".home__address .home__letter > span"),
  );

  onScroll(() => {
    const box = line.getBoundingClientRect();
    const travel =
      document.documentElement.scrollHeight - (box.top + window.scrollY);
    const progress = clamp(
      (window.innerHeight - box.top) / (travel * FINISH_AT),
    );
    const drawn = clamp((progress - LOOP_STARTS_AT) / (1 - LOOP_STARTS_AT));
    line.style.setProperty("--drawn", drawn.toFixed(3));

    letters.forEach((letter, index) => {
      const start = (index / (letters.length - 1)) * (1 - SWEEP_WIDTH);
      const share = clamp((progress - start) / SWEEP_WIDTH);
      letter.style.fontWeight = String(
        Math.round(THIN_WEIGHT + (FULL_WEIGHT - THIN_WEIGHT) * share),
      );
    });
  }, signal);
};

export const offerEmail: Setup = (page, signal) => {
  const button = page.querySelector<HTMLButtonElement>("[data-email]");
  const copied = page.querySelector<HTMLElement>(".home__copied");
  const status = page.querySelector(".home__email [role=status]");
  if (!button || !copied || !status) return;
  if (!wantsStillness()) weighOnScroll(button, signal);

  const email = button.dataset.email ?? "";
  let timer: ReturnType<typeof setTimeout> | undefined;

  const showCopied = (isCopied: boolean) => {
    button.dataset.copied = String(isCopied);
    copied.hidden = !isCopied;
    status.textContent = isCopied ? "Email address copied" : "";
  };

  button.addEventListener("click", async () => {
    if (!(await copyText(email))) {
      window.location.href = `mailto:${email}`;
      return;
    }
    showCopied(true);
    clearTimeout(timer);
    timer = setTimeout(() => showCopied(false), COPIED_FOR_MS);
  });
};
