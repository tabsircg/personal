import type { Setup } from "./setup";

const MOST_HEARTS = 50;
const SEND_AFTER_MS = 600;
const PULSE_MS = 470;
const BURST_MS = 1200;
const DROPS = 9;

const deviceId = () => {
  const known = /(?:^|;\s*)felt-id=([^;]+)/.exec(document.cookie)?.[1];
  if (known) return known;
  const id = crypto.randomUUID();
  document.cookie = `felt-id=${id}; path=/; max-age=31536000; samesite=lax`;
  return id;
};

const dropMarkup = (_: unknown, index: number) => {
  const angle =
    (index / DROPS) * Math.PI * 2 - Math.PI / 2 + (Math.random() - 0.5) * 0.4;
  const reach = 42 + Math.random() * 32;
  const x = Math.cos(angle) * reach;
  const y = Math.sin(angle) * reach - 6;
  const size = 0.5 + Math.random() * 0.8;
  return `<span class="particle" style="--tx:${x}px;--ty:${y}px;--s:${size}"></span>`;
};

const burst = (stage: HTMLElement) => {
  const splash = document.createElement("span");
  splash.className = "burst";
  splash.innerHTML = `<span class="splash-ring"></span>${Array.from({ length: DROPS }, dropMarkup).join("")}<span class="plus-one">+1</span>`;
  stage.append(splash);
  setTimeout(() => splash.remove(), BURST_MS);
};

export const countHearts: Setup = (page, signal) => {
  const holder = page.querySelector<HTMLElement>("[data-felt]");
  const button = holder?.querySelector("button");
  const stage = holder?.querySelector<HTMLElement>(".heart-stage");
  const total = holder?.querySelector("[data-felt-total]");
  const own = holder?.querySelector("[data-felt-own]");
  if (!holder || !button || !stage || !total || !own) return;

  const url = `/api/hearts/${holder.dataset.felt}?visitor=${deviceId()}`;
  let felt: { score: number; mine: number } | null = null;
  let sending: ReturnType<typeof setTimeout> | undefined;
  let pulsing: ReturnType<typeof setTimeout> | undefined;

  const show = ({ score, mine }: { score: number; mine: number }) => {
    const isFull = mine >= MOST_HEARTS;
    felt = { score, mine };
    total.textContent = String(score);
    own.textContent = String(mine);
    stage.style.setProperty("--fill", String(mine / MOST_HEARTS));
    button.setAttribute("aria-pressed", String(isFull));
    button.setAttribute(
      "aria-label",
      isFull ? "Felt maxed out" : "Tap to add warmth",
    );
  };

  const send = (count: number) =>
    fetch(url, {
      method: "POST",
      body: String(count),
      keepalive: true,
    }).catch(() => {});

  const pulse = () => {
    button.classList.remove("is-pulsing");
    requestAnimationFrame(() => button.classList.add("is-pulsing"));
    clearTimeout(pulsing);
    pulsing = setTimeout(() => button.classList.remove("is-pulsing"), PULSE_MS);
  };

  button.addEventListener("click", () => {
    if (!felt || felt.mine >= MOST_HEARTS) return;
    show({ score: felt.score + 1, mine: felt.mine + 1 });
    pulse();
    burst(stage);
    clearTimeout(sending);
    sending = setTimeout(send, SEND_AFTER_MS, felt.mine);
  });

  fetch(url, { signal })
    .then((response) => (response.ok ? response.json() : null))
    .then((answer) => answer && show(answer))
    .catch(() => {});
};
