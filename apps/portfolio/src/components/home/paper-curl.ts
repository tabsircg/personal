import { tone, type Sheet } from "./page-copy";

export type TurnDirection = "forward" | "backward";

const DEGREE = Math.PI / 180;
const FRONT_ANGLES = [0, 35, 70, 90].map((angle) => angle * DEGREE);
const BACK_ANGLES = [90, 117, 144, 170].map((angle) => angle * DEGREE);
const INKED_BANDS = 2;
const WRAP = 170 * DEGREE;

const STEPS = 48;
const DURATION_MS = 1150;
const WAITING_PACE = 0.35;
const START_TILT = 0.56;
const END_TILT = 0.06;
const CLEARANCE = 90;

const OVERLAP = 0.8;
const TUCK = 0.6;
const SLIVER = 0.2;
const MAX_TAPER = 24;
const RIBBON_WIDTH = 100;
const SHADES = 16;
const CREASE_FROM = 135 * DEGREE;
const CREASE = 0.03;
const CAST_REACH = 150;
const LIFT_BLUR = 72;
const LIFT_SCALE = 1 / 8;
const GHOST_INK = 0.07;
const GHOST_SCALE = 1.25;

interface Frame {
  tilt: number;
  fold: number;
}

type Move = (frame: Frame) => string;

interface Patch {
  left: number;
  top: number;
  width: number;
  height: number;
  canvas: HTMLCanvasElement;
}

export interface Curl {
  lay: (direction: TurnDirection, copy: HTMLElement) => void;
  print: (sketch: HTMLCanvasElement) => void;
  elapsed: () => number;
  settle: () => Promise<void>;
  remove: () => void;
}

const px = (value: number) => `${value.toFixed(2)}px`;
const rad = (value: number) => `${value.toFixed(5)}rad`;

const clamp = (value: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value));

const box = (
  className: string,
  style: Partial<CSSStyleDeclaration> = {},
  children: HTMLElement[] = [],
) => {
  const element = document.createElement("div");
  element.className = className;
  Object.assign(element.style, style);
  element.append(...children);
  return element;
};

const tint = (
  size: { width: number; height: number },
  rows: number,
  paint: (context: CanvasRenderingContext2D) => void,
) => {
  const canvas = document.createElement("canvas");
  canvas.className = "curl__part";
  canvas.width = 1;
  canvas.height = rows;
  canvas.style.width = px(size.width);
  canvas.style.height = px(size.height);
  const context = canvas.getContext("2d");
  if (context) paint(context);
  return canvas;
};

const fade = (width: number, height: number, color: string) =>
  tint({ width, height }, 64, (context) => {
    const gradient = context.createLinearGradient(0, 0, 0, 64);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, "transparent");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 1, 64);
  });

const shadeAt = (angle: number) =>
  0.24 * Math.sin(angle) ** 1.6 +
  CREASE * clamp((angle - CREASE_FROM) / (WRAP - CREASE_FROM), 0, 1) ** 2;

const bentPaper = (from: number, to: number, height: number) =>
  tint({ width: RIBBON_WIDTH, height }, SHADES, (context) => {
    const face = tone("--page");
    const back = tone("--page-back");
    const ink = tone("--page-ink");

    for (let row = 0; row < SHADES; row += 1) {
      const angle = from + ((to - from) * (row + 0.5)) / SHADES;
      const layers: [string, number][] = [
        [face, 1],
        [back, clamp(angle / (Math.PI / 2) - 1, 0, 1)],
        [ink, shadeAt(angle)],
      ];
      layers.forEach(([color, alpha]) => {
        context.globalAlpha = alpha;
        context.fillStyle = color;
        context.fillRect(0, row, 1, 1);
      });
    }
  });

const liftShadow = ({ width, height }: Sheet) => {
  const canvas = document.createElement("canvas");
  canvas.className = "curl__part";
  canvas.width = Math.round((width + LIFT_BLUR * 2) * LIFT_SCALE);
  canvas.height = Math.round((height + LIFT_BLUR * 2) * LIFT_SCALE);
  Object.assign(canvas.style, {
    left: px(-LIFT_BLUR),
    top: px(-LIFT_BLUR),
    width: px(width + LIFT_BLUR * 2),
    height: px(height + LIFT_BLUR * 2),
  });

  const context = canvas.getContext("2d");
  if (context) {
    context.scale(LIFT_SCALE, LIFT_SCALE);
    context.shadowColor = tone("--page-shadow");
    context.shadowBlur = LIFT_BLUR * LIFT_SCALE;
    context.fillStyle = tone("--page-back");
    context.fillRect(LIFT_BLUR, LIFT_BLUR, width, height);
  }
  return canvas;
};

const coat = (canvas: HTMLCanvasElement, width: number, height: number) => {
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return null;
  context.fillStyle = tone("--page-back");
  context.fillRect(0, 0, width, height);
  return context;
};

const pageCanvas = (width: number, height: number) => {
  const canvas = document.createElement("canvas");
  canvas.className = "curl__part";
  canvas.style.width = px(width);
  canvas.style.height = px(height);
  return canvas;
};

const cutPatches = ({ width, height }: Sheet, radius: number): Patch[] => {
  const bent = radius * WRAP;
  const deep = Math.min(height, Math.ceil(bent / Math.cos(START_TILT)));
  const wide = Math.min(width, Math.ceil(bent * Math.sin(START_TILT)));
  return [
    { left: 0, top: height - deep, width, height: deep },
    { left: width - wide, top: 0, width: wide, height: height - deep },
  ].map((area) => {
    const canvas = pageCanvas(area.width, area.height);
    canvas.style.left = px(area.left);
    canvas.style.top = px(area.top);
    return { ...area, canvas };
  });
};

const pace = (time: number) =>
  0.45 * (time * time * (3 - 2 * time)) + 0.55 * time;

const tipOf = ({ width, height }: Sheet, tilt: number) =>
  width * Math.sin(tilt) + height * Math.cos(tilt);

const planFrames = (sheet: Sheet, radius: number): Frame[] => {
  const start = tipOf(sheet, START_TILT);
  const end = -(sheet.top + radius + CLEARANCE);

  return Array.from({ length: STEPS + 1 }, (_, step) => {
    const progress = pace(step / STEPS);
    const settled = 1 - (1 - progress) ** 1.7;
    return {
      tilt: START_TILT + (END_TILT - START_TILT) * settled,
      fold: start + (end - start) * progress,
    };
  });
};

const edgesAt = ({ width, height }: Sheet, tilt: number, depth: number) => {
  const sin = Math.sin(tilt);
  const cos = Math.cos(tilt);
  return {
    left:
      depth > height * cos
        ? (depth * cos - height) / sin
        : (-depth * sin) / cos,
    right:
      depth < width * sin ? (depth * cos) / sin : (width - depth * sin) / cos,
  };
};

const fitToPage = (
  sheet: Sheet,
  { tilt, fold }: Frame,
  from: number,
  length: number,
) => {
  const tip = tipOf(sheet, tilt);
  const start = fold + from;
  const near = clamp(start - OVERLAP, 0, tip - SLIVER);
  const far = clamp(start + length + OVERLAP, near + SLIVER, tip);
  const head = edgesAt(sheet, tilt, near);
  const foot = edgesAt(sheet, tilt, far);
  const widest = Math.max(head.right - head.left, foot.right - foot.left);
  const headSpan = Math.max(head.right - head.left, widest / MAX_TAPER);
  const footSpan = Math.max(foot.right - foot.left, widest / MAX_TAPER);
  const taper = headSpan / footSpan;
  const lean = (foot.left - head.left) / (far - near);
  const headAt = clamp(near - start, -OVERLAP, length);

  return [
    `translate(${px(head.left)}, ${px(headAt)})`,
    `matrix(1, 0, ${lean.toFixed(5)}, 1, 0, 0)`,
    `scale(${(headSpan / RIBBON_WIDTH).toFixed(5)}, ${((taper * (far - near)) / length).toFixed(5)})`,
    `matrix3d(1, 0, 0, 0, 0, 1, 0, ${((taper - 1) / length).toFixed(7)}, 0, 0, 1, 0, 0, 0, 0, 1)`,
  ].join(" ");
};

const run = (
  animation: Animation,
  pace: number,
  from: Animation["currentTime"],
) => {
  animation.cancel();
  animation.playbackRate = pace;
  animation.currentTime = from;
  animation.play();
};

const createCurl = (sheet: Sheet): Curl => {
  const { width, height, top } = sheet;
  const radius = clamp(Math.min(width, height) * 0.135, 44, 96);
  const reach = Math.ceil(Math.hypot(width, height) + top + radius + CLEARANCE);
  const plan = planFrames(sheet, radius);
  const animations: Animation[] = [];
  let heading = 1;

  const move = <Part extends HTMLElement>(part: Part, transform: Move) => {
    animations.push(
      new Animation(
        new KeyframeEffect(
          part,
          plan.map((frame) => ({ transform: transform(frame) })),
          { duration: DURATION_MS, fill: "both" },
        ),
      ),
    );
    return part;
  };

  const bend =
    (angle: number, tangent: number): Move =>
    ({ tilt, fold }) =>
      `rotate(${rad(-tilt)}) translate3d(0, ${px(fold + radius * Math.sin(angle))}, ${px(radius * (1 - Math.cos(angle)))}) rotateX(${rad(tangent)})`;

  const flatten =
    (from: number): Move =>
    ({ tilt, fold }) =>
      `translateY(${px(-(fold + from))}) rotate(${rad(tilt)})`;

  const crop = (
    window: HTMLElement,
    content: HTMLElement,
    above: number,
    below: number,
  ) => {
    Object.assign(content.style, { left: px(reach), top: px(above) });
    Object.assign(window.style, {
      left: px(-reach),
      top: px(-above),
      width: px(width + reach * 2),
      height: px(above + below),
      transformOrigin: `${reach}px ${above}px`,
    });
  };

  const band = (size: number, content: HTMLElement, lead = OVERLAP) => {
    const window = box("curl__part curl__part--cropped", {}, [content]);
    crop(window, content, lead, size + OVERLAP);
    return window;
  };

  const ribbon = (from: number, to: number) => {
    const length = radius * (to - from);
    const place = bend(from, (from + to) / 2);
    return move(
      bentPaper(from, to, length),
      (frame) =>
        `${place(frame)} ${fitToPage(sheet, frame, radius * from, length)}`,
    );
  };

  const inkedBand = (from: number, to: number, patches: Patch[]) => {
    const ink = box(
      "curl__part",
      {},
      patches.map(({ canvas }) => canvas),
    );
    return move(
      band(radius * (to - from), move(ink, flatten(radius * from))),
      bend(from, (from + to) / 2),
    );
  };

  const pane = move(
    box("curl__part curl__pane", { width: px(width), height: px(height) }),
    flatten(0),
  );
  const opening = move(
    band(0, pane),
    ({ tilt, fold }) => `rotate(${rad(-tilt)}) translateY(${px(fold)})`,
  );
  const cast = move(
    fade(width + reach * 2, radius + CAST_REACH, tone("--page-shadow")),
    ({ tilt, fold }) => `rotate(${rad(-tilt)}) translateY(${px(fold)})`,
  );
  cast.style.left = px(-reach);
  cast.style.transformOrigin = `${reach}px 0`;

  const inks = Array.from({ length: INKED_BANDS }, () =>
    cutPatches(sheet, radius),
  );
  const back = pageCanvas(width, height);
  const leaf = move(
    box("curl__part", {}, [liftShadow(sheet), back]),
    flatten(radius * WRAP),
  );
  const flap = move(band(reach, leaf, radius * TUCK), bend(WRAP, WRAP));
  const [front, behind] = [FRONT_ANGLES, BACK_ANGLES].map((angles) =>
    angles.slice(1).map((to, index) => ribbon(angles[index], to)),
  );

  const place = { top: px(top), height: px(height) };
  const blank = box("curl__blank");
  const under = box("curl curl--under", place, [blank, opening, cast]);
  const over = box("curl curl--over", place, [
    ...front.flatMap((part, index) =>
      inks[index]
        ? [
            part,
            inkedBand(
              FRONT_ANGLES[index],
              FRONT_ANGLES[index + 1],
              inks[index],
            ),
          ]
        : [part],
    ),
    flap,
    ...behind,
  ]);

  return {
    lay: (direction, copy) => {
      heading = direction === "forward" ? 1 : -1;
      if (direction === "forward") crop(opening, pane, reach, 0);
      else crop(opening, pane, 0, reach);
      pane.replaceChildren(copy);
      coat(back, 1, 1);
      under.prepend(blank);
      document.querySelector(".home")?.append(under, over);

      const start = heading > 0 ? 0 : DURATION_MS;
      animations.forEach((animation) =>
        run(animation, heading * WAITING_PACE, start),
      );
    },
    print: (sketch) => {
      const scale = sketch.width / width;
      inks.flat().forEach(({ canvas, ...area }) => {
        canvas.width = Math.round(area.width * scale);
        canvas.height = Math.round(area.height * scale);
        canvas
          .getContext("2d")
          ?.drawImage(sketch, -area.left * scale, -area.top * scale);
      });

      const context = coat(back, width * GHOST_SCALE, height * GHOST_SCALE);
      if (context) {
        const { width: right, height: bottom } = back;
        const shade = context.createLinearGradient(
          right,
          bottom,
          right * 0.7,
          0,
        );
        shade.addColorStop(0, "transparent");
        shade.addColorStop(1, tone("--page-fold"));
        context.fillStyle = shade;
        context.fillRect(0, 0, right, bottom);
        context.globalAlpha = GHOST_INK;
        context.drawImage(sketch, 0, 0, back.width, back.height);
      }
      sketch.width = 0;
    },
    elapsed: () => {
      const reached = Number(animations[0].currentTime);
      return heading > 0 ? reached : DURATION_MS - reached;
    },
    settle: async () => {
      blank.remove();
      const reached = animations[0].currentTime;
      animations.forEach((animation) => run(animation, heading, reached));
      await Promise.all(animations.map((animation) => animation.finished));
    },
    remove: () => {
      under.remove();
      over.remove();
      pane.replaceChildren();
      animations.forEach((animation) => animation.cancel());
      back.width = 0;
      inks.flat().forEach(({ canvas }) => {
        canvas.width = 0;
      });
    },
  };
};

let kept: { size: string; curl: Curl } | null = null;

export const curlFor = (sheet: Sheet): Curl => {
  const size = [sheet.width, sheet.height, sheet.top].join();
  if (kept?.size !== size) kept = { size, curl: createCurl(sheet) };
  return kept.curl;
};
