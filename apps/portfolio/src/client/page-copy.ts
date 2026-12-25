const OFFSCREEN_MARGIN = 48;
const SHARPEST = 2;
const HAIRLINE = 2;
const SEE_THROUGH = /, 0\)$/;
const GRAPH = { tilt: -0.0122, bleed: 4, gap: 12 };
const TAPE = { tilt: 0.0279, rise: 12, width: 96, height: 26 };

export interface Sheet {
  width: number;
  height: number;
  top: number;
}

export const sheetBelow = (top: number): Sheet => ({
  width: document.documentElement.clientWidth,
  height: window.innerHeight - top,
  top,
});

export const tone = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name);

const px = (value: number) => `${value.toFixed(2)}px`;

const isOutside = (area: DOMRect, { top, height }: Sheet) =>
  area.bottom < top - OFFSCREEN_MARGIN ||
  area.top > top + height + OFFSCREEN_MARGIN;

const isReady = (picture: HTMLImageElement | HTMLVideoElement) =>
  picture instanceof HTMLImageElement
    ? picture.complete && picture.naturalWidth > 0
    : picture.readyState >= 2;

const freezeVideo = (video: HTMLVideoElement) => {
  const { width, height, borderRadius, objectFit } = getComputedStyle(video);
  const still = document.createElement("canvas");
  const hasFrame = isReady(video) && video.currentTime > 0;

  if (hasFrame) {
    still.width = Math.round(video.clientWidth * devicePixelRatio);
    still.height = Math.round(
      (still.width * video.videoHeight) / video.videoWidth,
    );
    still.getContext("2d")?.drawImage(video, 0, 0, still.width, still.height);
  }

  const picture = hasFrame
    ? still
    : Object.assign(new Image(), { src: video.poster });
  Object.assign(picture.style, {
    display: "block",
    width,
    height,
    borderRadius,
    objectFit,
    maxWidth: "none",
  });
  return picture;
};

const copyDrawing = (drawing: SVGElement) => {
  const copy = drawing.cloneNode(true) as SVGElement;
  copy.querySelectorAll("mask").forEach((mask) => mask.remove());
  copy
    .querySelectorAll("[mask]")
    .forEach((shape) => shape.removeAttribute("mask"));
  return copy;
};

const pinCopy = (copy: HTMLElement, source: Element) => {
  const margin = source.parentElement ?? source;
  const offset =
    source.getBoundingClientRect().top - margin.getBoundingClientRect().top;
  copy.style.position = "relative";
  copy.style.top = px(offset);
};

const copyElement = (source: Element, sheet: Sheet): Element | null => {
  if (source instanceof HTMLScriptElement) return null;
  if (source instanceof SVGElement) return copyDrawing(source);
  if (source instanceof HTMLVideoElement) return freezeVideo(source);

  const copy = source.cloneNode(false) as HTMLElement;
  copy.removeAttribute("id");
  if (source.matches(".post__pinned")) pinCopy(copy, source);

  const isEmptied =
    source instanceof HTMLElement &&
    source.offsetHeight > 0 &&
    source.childElementCount > 0 &&
    isOutside(source.getBoundingClientRect(), sheet);
  if (isEmptied) {
    copy.style.boxSizing = "border-box";
    copy.style.height = px(source.offsetHeight);
    return copy;
  }

  source.childNodes.forEach((child) => {
    const twin =
      child instanceof Element
        ? copyElement(child, sheet)
        : child.cloneNode(false);
    if (twin) copy.append(twin);
  });
  return copy;
};

export const copyPage = (page: HTMLElement, sheet: Sheet): HTMLElement => {
  const area = page.getBoundingClientRect();
  const copy = copyElement(page, sheet) as HTMLElement;
  Object.assign(copy.style, {
    position: "absolute",
    left: px(area.left),
    top: px(area.top - sheet.top),
    width: px(area.width),
    height: px(area.height),
  });
  return copy;
};

const sketchRules = (context: CanvasRenderingContext2D, page: HTMLElement) => {
  const style = getComputedStyle(page);
  const gap = parseFloat(style.getPropertyValue("--rule"));
  const from = parseFloat(style.getPropertyValue("--ruled-from"));
  const { left, top, width } = page.getBoundingClientRect();
  const skipped = Math.max(0, Math.floor(-(top + from) / gap));

  context.fillStyle = style.getPropertyValue("--page-line");
  for (
    let line = top + from + skipped * gap;
    line < window.innerHeight;
    line += gap
  ) {
    context.fillRect(left, line, width, 1);
  }
};

const ascents = new Map<string, number>();

const ascentOf = (context: CanvasRenderingContext2D, font: string) => {
  const known = ascents.get(font);
  if (known !== undefined) return known;
  const ascent = context.measureText("x").fontBoundingBoxAscent;
  ascents.set(font, ascent);
  return ascent;
};

const sketchText = (
  context: CanvasRenderingContext2D,
  text: Text,
  style: CSSStyleDeclaration,
) => {
  const line = text.data.trim();
  if (!line) return;

  const font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  context.font = font;
  context.letterSpacing =
    style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
  context.fillStyle = style.color;

  const ascent = ascentOf(context, font);
  const range = document.createRange();
  const start = text.data.indexOf(line);
  const rectsOf = (from: number, length: number) => {
    range.setStart(text, from);
    range.setEnd(text, from + length);
    return range.getClientRects();
  };

  const lines = rectsOf(start, line.length);
  if (lines.length === 1) {
    context.fillText(line, lines[0].left, lines[0].top + ascent);
    return;
  }
  for (const word of text.data.matchAll(/\S+/g)) {
    const [place] = rectsOf(word.index, word[0].length);
    if (place) context.fillText(word[0], place.left, place.top + ascent);
  }
};

const sketchDrawing = (
  context: CanvasRenderingContext2D,
  drawing: SVGElement,
) => {
  drawing.querySelectorAll<SVGPathElement>("path").forEach((path) => {
    const place = path.getScreenCTM();
    if (!place || path.closest("mask")) return;
    context.save();
    context.transform(place.a, place.b, place.c, place.d, place.e, place.f);
    context.fillStyle = getComputedStyle(path).fill;
    context.fill(new Path2D(path.getAttribute("d") ?? ""));
    context.restore();
  });
};

const sketchGraphPaper = (context: CanvasRenderingContext2D, area: DOMRect) => {
  const width = area.width + GRAPH.bleed * 2;
  const left = -width / 2;
  const top = -area.height / 2;

  context.save();
  context.translate(area.left + area.width / 2, area.top + area.height / 2);
  context.rotate(GRAPH.tilt);
  context.fillStyle = tone("--page");
  context.shadowColor = tone("--page-shadow");
  context.shadowBlur = GRAPH.gap;
  context.fillRect(left, top, width, area.height);
  context.shadowColor = "transparent";
  context.fillStyle = tone("--graph-line");
  for (let row = 0; row < area.height; row += GRAPH.gap) {
    context.fillRect(left, top + row, width, 1);
  }
  for (let column = 0; column < width; column += GRAPH.gap) {
    context.fillRect(left + column, top, 1, area.height);
  }
  context.restore();
};

const sketchTape = (context: CanvasRenderingContext2D, area: DOMRect) => {
  context.save();
  context.translate(
    area.left + area.width / 2,
    area.top - TAPE.rise + TAPE.height / 2,
  );
  context.rotate(TAPE.tilt);
  context.fillStyle = tone("--tape");
  context.fillRect(-TAPE.width / 2, -TAPE.height / 2, TAPE.width, TAPE.height);
  context.restore();
};

const sketchElement = (
  context: CanvasRenderingContext2D,
  element: Element,
  sheet: Sheet,
) => {
  const area = element.getBoundingClientRect();
  if (area.width < HAIRLINE || isOutside(area, sheet)) return;
  if (element instanceof SVGElement) return sketchDrawing(context, element);

  if (
    element instanceof HTMLImageElement ||
    element instanceof HTMLVideoElement
  ) {
    if (isReady(element)) {
      context.drawImage(element, area.left, area.top, area.width, area.height);
    }
    return;
  }

  const style = getComputedStyle(element);
  if (!SEE_THROUGH.test(style.backgroundColor)) {
    context.fillStyle = style.backgroundColor;
    context.fillRect(area.left, area.top, area.width, area.height);
  }

  const isCode = element.matches(".code");
  if (isCode) sketchGraphPaper(context, area);

  const isCropped = style.overflowX !== "visible";
  if (isCropped) {
    context.save();
    context.beginPath();
    context.rect(area.left, area.top, area.width, area.height);
    context.clip();
  }
  element.childNodes.forEach((child) => {
    if (child instanceof Element) sketchElement(context, child, sheet);
    else if (child instanceof Text) sketchText(context, child, style);
  });
  if (isCropped) context.restore();
  if (isCode) sketchTape(context, area);
};

export const sketchPage = (page: HTMLElement, sheet: Sheet) => {
  const scale = Math.min(devicePixelRatio, SHARPEST);
  const sketch = document.createElement("canvas");
  sketch.width = Math.round(sheet.width * scale);
  sketch.height = Math.round(sheet.height * scale);

  const context = sketch.getContext("2d");
  if (!context) return sketch;
  context.scale(scale, scale);
  context.translate(0, -sheet.top);
  sketchRules(context, page);
  sketchElement(context, page, sheet);
  return sketch;
};
