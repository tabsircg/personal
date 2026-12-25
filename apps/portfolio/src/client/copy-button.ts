import { copyText } from "./copy-text";
import type { Setup } from "./setup";

const COPIED_FOR_MS = 2000;

const offerCopy = (
  button: HTMLButtonElement,
  copiedLabel: string,
  readText: () => string,
) => {
  const label = button.textContent;
  let timer: ReturnType<typeof setTimeout> | undefined;

  button.addEventListener("click", async () => {
    if (!(await copyText(readText()))) return;
    button.textContent = copiedLabel;
    clearTimeout(timer);
    timer = setTimeout(() => {
      button.textContent = label;
    }, COPIED_FOR_MS);
  });
};

export const copyLink: Setup = (page) =>
  page
    .querySelectorAll<HTMLButtonElement>("[data-copy-link]")
    .forEach((button) =>
      offerCopy(button, "Link copied", () => button.dataset.copyLink ?? ""),
    );

export const copyCode: Setup = (page) =>
  page
    .querySelectorAll<HTMLButtonElement>("[data-copy-code]")
    .forEach((button) =>
      offerCopy(
        button,
        "Copied",
        () => button.closest(".code")?.querySelector("code")?.textContent ?? "",
      ),
    );
