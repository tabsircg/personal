const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function bezierPoint(t, p0, p1, p2, p3) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  return {
    x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
    y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y
  };
}

export class VisualPointer {
  constructor(page) {
    this.page = page;
    this.pos = { x: 250, y: 200 };
  }

  async install() {
    await this.page.addInitScript(() => {
      const attach = () => {
        if (document.getElementById('__visual_mouse_dot__')) return;
        const dot = document.createElement('div');
        dot.id = '__visual_mouse_dot__';
        dot.style.position = 'fixed';
        dot.style.width = '9px';
        dot.style.height = '9px';
        dot.style.background = 'radial-gradient(circle, #ff2222 45%, rgba(255, 0, 0, 0.6) 100%)';
        dot.style.border = '1.5px solid #ffffff';
        dot.style.boxShadow = '0 0 6px rgba(255, 0, 0, 0.8), 0 0 3px rgba(0, 0, 0, 0.6)';
        dot.style.borderRadius = '50%';
        dot.style.zIndex = '2147483647';
        dot.style.pointerEvents = 'none';
        dot.style.transform = 'translate(-50%, -50%)';
        dot.style.transition = 'left 0.03s linear, top 0.03s linear, transform 0.08s ease';
        dot.style.willChange = 'left, top, transform';
        dot.style.display = 'block';
        dot.style.left = '250px';
        dot.style.top = '200px';
        (document.body || document.documentElement).appendChild(dot);

        window.addEventListener('mousemove', (e) => {
          dot.style.left = `${e.clientX}px`;
          dot.style.top = `${e.clientY}px`;
        }, { passive: true, capture: true });

        window.addEventListener('mousedown', () => {
          dot.style.transform = 'translate(-50%, -50%) scale(0.65)';
        }, { passive: true, capture: true });

        window.addEventListener('mouseup', () => {
          dot.style.transform = 'translate(-50%, -50%) scale(1)';
        }, { passive: true, capture: true });
      };

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', attach);
      } else {
        attach();
      }
    }).catch(() => {});

    await this.ensureOverlay();
  }

  async ensureOverlay() {
    await this.page.evaluate(() => {
      if (document.getElementById('__visual_mouse_dot__')) return;
      const dot = document.createElement('div');
      dot.id = '__visual_mouse_dot__';
      dot.style.position = 'fixed';
      dot.style.width = '9px';
      dot.style.height = '9px';
      dot.style.background = 'radial-gradient(circle, #ff2222 45%, rgba(255, 0, 0, 0.6) 100%)';
      dot.style.border = '1.5px solid #ffffff';
      dot.style.boxShadow = '0 0 6px rgba(255, 0, 0, 0.8), 0 0 3px rgba(0, 0, 0, 0.6)';
      dot.style.borderRadius = '50%';
      dot.style.zIndex = '2147483647';
      dot.style.pointerEvents = 'none';
      dot.style.transform = 'translate(-50%, -50%)';
      dot.style.transition = 'left 0.03s linear, top 0.03s linear, transform 0.08s ease';
      dot.style.willChange = 'left, top, transform';
      dot.style.display = 'block';
      dot.style.left = '250px';
      dot.style.top = '200px';
      (document.body || document.documentElement).appendChild(dot);

      window.addEventListener('mousemove', (e) => {
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
      }, { passive: true, capture: true });

      window.addEventListener('mousedown', () => {
        dot.style.transform = 'translate(-50%, -50%) scale(0.65)';
      }, { passive: true, capture: true });

      window.addEventListener('mouseup', () => {
        dot.style.transform = 'translate(-50%, -50%) scale(1)';
      }, { passive: true, capture: true });
    }).catch(() => {});
  }

  async move(toX, toY, durationMs = 450) {
    await this.ensureOverlay();
    const from = { ...this.pos };
    const to = { x: toX, y: toY };
    const distance = Math.hypot(to.x - from.x, to.y - from.y);

    if (distance < 3) {
      await this.page.mouse.move(to.x, to.y);
      this.pos = to;
      return;
    }

    const midX = (from.x + to.x) / 2;
    const midY = (from.y + to.y) / 2;
    const spread = Math.min(60, Math.max(10, distance * 0.15));

    const cp1 = {
      x: from.x + (midX - from.x) * 0.5 + (Math.random() - 0.5) * spread,
      y: from.y + (midY - from.y) * 0.5 + (Math.random() - 0.5) * spread
    };
    const cp2 = {
      x: midX + (to.x - midX) * 0.5 + (Math.random() - 0.5) * spread,
      y: midY + (to.y - midY) * 0.5 + (Math.random() - 0.5) * spread
    };

    const steps = Math.max(22, Math.floor(durationMs / 12));
    const stepDelay = Math.floor(durationMs / steps);

    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const easedT = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      const pt = bezierPoint(easedT, from, cp1, cp2, to);

      await this.page.mouse.move(pt.x, pt.y);
      await sleep(stepDelay);
    }

    await this.page.mouse.move(to.x, to.y);
    this.pos = to;
  }

  async click(targetX, targetY) {
    await this.move(targetX, targetY, 400 + Math.random() * 150);
    await sleep(120 + Math.random() * 100);
    await this.page.mouse.down();
    await sleep(75 + Math.random() * 40);
    await this.page.mouse.up();
    await sleep(100 + Math.random() * 80);
  }
}
