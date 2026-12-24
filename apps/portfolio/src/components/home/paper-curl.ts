export type TurnDirection = "forward" | "backward";

const STRIPS = 12;
const WRAP = (170 * Math.PI) / 180;
const STEPS = 48;
const START_TILT = 0.56;
const END_TILT = 0.06;
const CLEARANCE = 90;
const OFFSCREEN_MARGIN = 48;
const SEAM = 2;
const DURATION_MS = 1150;

interface Frame {
  tilt: number;
  fold: number;
}

interface Part {
  element: HTMLElement;
  frames: Keyframe[];
}

export interface Sheet {
  width: number;
  height: number;
  top: number;
  node: HTMLElement;
}

export interface Curl {
  lay: (direction: TurnDirection) => void;
  play: (direction: TurnDirection) => Promise<void>;
  remove: () => void;
}

const px = (value: number) => `${value.toFixed(2)}px`;
const rad = (value: number) => `${value.toFixed(5)}rad`;

const box = (className: string, style: Partial<CSSStyleDeclaration> = {}) => {
  const element = document.createElement("div");
  element.className = className;
  Object.assign(element.style, style);
  return element;
};

const freezeVideo = (source: HTMLVideoElement, copy: Element) => {
  const { width, height, borderRadius, objectFit } = getComputedStyle(source);
  const still = document.createElement("canvas");
  const context = still.getContext("2d");

  if (source.readyState >= 2 && source.currentTime > 0 && context) {
    still.width = source.videoWidth;
    still.height = source.videoHeight;
    context.drawImage(source, 0, 0);
  }

  const picture =
    still.width && source.currentTime > 0
      ? still
      : Object.assign(new Image(), { src: source.poster });
  Object.assign(picture.style, {
    display: "block",
    width,
    height,
    borderRadius,
    objectFit,
    maxWidth: "none",
  });
  copy.replaceWith(picture);
};

const thinOut = (
  source: Element,
  copy: Element,
  top: number,
  bottom: number,
) => {
  const copies = Array.from(copy.children);

  Array.from(source.children).forEach((child, index) => {
    const twin = copies[index];
    if (!(child instanceof HTMLElement) || !(twin instanceof HTMLElement)) {
      return;
    }
    if (child instanceof HTMLScriptElement) return twin.remove();
    if (child instanceof HTMLVideoElement) return freezeVideo(child, twin);

    const area = child.getBoundingClientRect();
    const hidden = area.bottom < top || area.top > bottom;
    if (hidden && child.offsetHeight > 0 && child.childElementCount > 0) {
      twin.replaceChildren();
      twin.style.boxSizing = "border-box";
      twin.style.height = px(child.offsetHeight);
      return;
    }
    thinOut(child, twin, top, bottom);
  });
};

export const takeSheet = (page: HTMLElement, top: number): Sheet => {
  const root = page.closest<HTMLElement>(".home");
  const width = document.documentElement.clientWidth;
  const height = window.innerHeight - top;
  const area = page.getBoundingClientRect();
  const copy = page.cloneNode(true) as HTMLElement;

  thinOut(
    page,
    copy,
    top - OFFSCREEN_MARGIN,
    window.innerHeight + OFFSCREEN_MARGIN,
  );
  Object.assign(copy.style, {
    position: "absolute",
    left: px(area.left),
    top: px(area.top - top),
    width: px(area.width),
    height: px(area.height),
  });

  const node = box(`${root?.className ?? "home"} curl__sheet`, {
    width: px(width),
    height: px(height),
  });
  node.append(copy);
  return { width, height, top, node };
};

const shadeAt = (angle: number) => 0.24 * Math.sin(angle) ** 1.6;

const ink = (alpha: number) =>
  `color-mix(in srgb, var(--page-ink) ${(alpha * 100).toFixed(1)}%, transparent)`;

const shadeBetween = (from: number, to: number) =>
  `linear-gradient(${ink(shadeAt(from))}, ${ink(shadeAt(to))})`;

const pace = (time: number) =>
  0.45 * (time * time * (3 - 2 * time)) + 0.55 * time;

const planFrames = (sheet: Sheet, radius: number): Frame[] => {
  const start =
    sheet.width * Math.sin(START_TILT) + sheet.height * Math.cos(START_TILT);
  const end = -(sheet.top + radius + CLEARANCE);

  return Array.from({ length: STEPS + 1 }, (_, step) => {
    const progress = pace(step / STEPS);
    const settle = 1 - (1 - progress) ** 1.7;
    return {
      tilt: START_TILT + (END_TILT - START_TILT) * settle,
      fold: start + (end - start) * progress,
    };
  });
};

export const createCurl = (sheet: Sheet): Curl => {
  const { width, height, top } = sheet;
  const radius = Math.min(96, Math.max(44, Math.min(width, height) * 0.135));
  const reach = Math.ceil(Math.hypot(width, height)) + 40;
  const strip = (radius * WRAP) / STRIPS;
  const plan = planFrames(sheet, radius);
  const parts: Part[] = [];

  const place = {
    top: px(top),
    width: px(width),
    height: px(height),
  };
  const under = box("curl curl--under", place);
  const over = box("curl curl--over", place);

  const track = (element: HTMLElement, transform: (frame: Frame) => string) => {
    parts.push({
      element,
      frames: plan.map((frame) => ({ transform: transform(frame) })),
    });
    return element;
  };

  const band = (size: number) =>
    box("curl__band", {
      left: px(-reach),
      width: px(width + reach * 2),
      height: px(size),
      transformOrigin: `${reach}px 0`,
    });

  const paper = (content: "front" | "back" | "blank") => {
    const face =
      content === "blank"
        ? box("curl__sheet curl__sheet--blank", {
            width: px(width),
            height: px(height),
          })
        : (sheet.node.cloneNode(true) as HTMLElement);
    sheet.node
      .querySelectorAll("canvas")
      .forEach((canvas, index) =>
        face
          .querySelectorAll("canvas")
          [index]?.getContext("2d")
          ?.drawImage(canvas, 0, 0),
      );
    if (content === "back") face.append(box("curl__veil"));
    face.style.left = px(reach);
    return face;
  };

  const shadow = band(radius + 150);
  shadow.className = "curl__shadow";
  under.append(
    track(
      shadow,
      ({ tilt, fold }) => `rotate(${rad(-tilt)}) translateY(${px(fold)})`,
    ),
  );

  const flat = track(
    band(reach),
    ({ tilt, fold }) => `rotate(${rad(-tilt)}) translateY(${px(fold - reach)})`,
  );
  flat.append(
    track(
      paper("front"),
      ({ tilt, fold }) =>
        `translateY(${px(reach - fold)}) rotate(${rad(tilt)})`,
    ),
  );
  under.append(flat);

  for (let index = 0; index < STRIPS; index += 1) {
    const from = (WRAP * index) / STRIPS;
    const to = (WRAP * (index + 1)) / STRIPS;
    const middle = (from + to) / 2;
    const lift = radius * (1 - Math.cos(from));
    const drift = radius * Math.sin(from);

    const outer = track(
      band(strip + 0.8),
      ({ tilt, fold }) =>
        `rotate(${rad(-tilt)}) translate3d(0, ${px(fold + drift)}, ${px(lift)}) rotateX(${rad(middle)})`,
    );
    const face = track(
      paper(middle < Math.PI / 2 ? "front" : "blank"),
      ({ tilt, fold }) =>
        `translateY(${px(-(fold + strip * index))}) rotate(${rad(tilt)})`,
    );
    const shade = track(
      band(strip + SEAM * 2),
      ({ tilt, fold }) =>
        `rotate(${rad(-tilt)}) translateY(${px(fold + strip * index - SEAM)})`,
    );
    shade.style.background = shadeBetween(from, to);
    face.append(shade);
    outer.append(face);
    over.append(outer);
  }

  const flap = track(
    band(reach),
    ({ tilt, fold }) =>
      `rotate(${rad(-tilt)}) translate3d(0, ${px(fold + radius * Math.sin(WRAP))}, ${px(radius * (1 - Math.cos(WRAP)))}) rotateX(${rad(WRAP)})`,
  );
  const back = track(
    paper("back"),
    ({ tilt, fold }) =>
      `translateY(${px(-(fold + strip * STRIPS))}) rotate(${rad(tilt)})`,
  );
  back.classList.add("curl__sheet--lifted");
  const glow = track(
    band(200),
    ({ tilt, fold }) =>
      `rotate(${rad(-tilt)}) translateY(${px(fold + strip * STRIPS)})`,
  );
  glow.classList.add("curl__glow");
  back.append(glow);
  flap.append(back);
  over.append(flap);

  const pose = (step: number) => {
    parts.forEach(({ element, frames }) => {
      element.style.transform = String(frames[step].transform);
    });
  };

  const lay = (direction: TurnDirection) => {
    pose(direction === "forward" ? 0 : STEPS);
    document.querySelector(".home")?.append(under, over);
  };

  return {
    lay,
    play: async (direction) => {
      const animations = parts.map(({ element, frames }) =>
        element.animate(frames, {
          duration: DURATION_MS,
          easing: "linear",
          fill: "both",
          direction: direction === "forward" ? "normal" : "reverse",
        }),
      );
      await Promise.all(animations.map((animation) => animation.finished));
    },
    remove: () => {
      under.remove();
      over.remove();
    },
  };
};
