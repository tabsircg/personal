const ROWS = 24;
const LINE = "rgba(89, 255, 160, 0.09)";
const LINE_LIT = "rgba(89, 255, 160, 0.24)";

export function mountCaseHeroField(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  const host = canvas.parentElement;
  if (!ctx || !host) return () => {};

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let raf = 0;
  let running = true;
  let visible = true;
  let lastT = 40000;

  const draw = (t: number) => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;

    for (let i = 0; i < ROWS; i++) {
      const base = ((i + 1.5) / (ROWS + 3)) * h;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 10) {
        const y =
          base +
          Math.sin(x * 0.0038 + i * 0.9 + t * 0.00016) * 14 +
          Math.sin(x * 0.0011 - i * 0.55 + t * 0.00007) * 26;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i % 6 === 2 ? LINE_LIT : LINE;
      ctx.stroke();
    }
  };

  const fit = () => {
    const rect = host.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, rect.width * dpr);
    canvas.height = Math.max(1, rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(lastT);
  };

  const loop = (t: number) => {
    if (!running) return;
    lastT = t;
    if (visible) draw(t);
    raf = requestAnimationFrame(loop);
  };

  const trackVisibility = () => {
    const rect = canvas.getBoundingClientRect();
    visible = rect.bottom > 0 && rect.top < innerHeight;
  };

  fit();
  trackVisibility();
  addEventListener("resize", fit);
  addEventListener("scroll", trackVisibility, { passive: true });

  if (reduced) draw(lastT);
  else raf = requestAnimationFrame(loop);

  return () => {
    running = false;
    cancelAnimationFrame(raf);
    removeEventListener("resize", fit);
    removeEventListener("scroll", trackVisibility);
  };
}
