import * as THREE from "three";
import type { ToyMount } from "./types";
import { projectsData } from "@/content/projects";
import { createDwellReporter } from "./dwell";

type Props = {
  snap: boolean;
  showDust: boolean;
};

const SX_PATTERN = [0, 14, -14, 10];
const SX = projectsData.map((_, i) => SX_PATTERN[i % SX_PATTERN.length]);
const SZ = (i: number) => -70 * i;

const VOID = 0x06070a;
const BODY = 0x1a2029;
const FACE = "#0C1015";

const PLACEHOLDER_W = 512;
const PLACEHOLDER_H = 320;
const PLACEHOLDER_MARGIN = 16;
const PLACEHOLDER_TICK = 12;
const PLACEHOLDER_LINE = 2;
const PLACEHOLDER_STROKE = "rgba(242,245,244,.09)";
const PLACEHOLDER_LABEL_COLOR = "rgba(242,245,244,.34)";
const PLACEHOLDER_LABEL_SIZE = 20;
const PLACEHOLDER_LABEL_TRACKING = 5;
const BLINK_SIZE = 6;
const BLINK_GAP = 8;
const BLINK_PERIOD = 800;
const BLINK_COLOR = "rgba(242,245,244,.4)";

const DOCK_HOLD_WIDE = 0.135;
const DOCK_HOLD_NARROW = 0.195;
const DOCK_ARC = 0.05;
const SNAP_BIAS = 0.3;
const SNAP_DIR_DEADBAND = 0.0002;
const PANEL_KEEP = 0.05;
const SNAP_IDLE_MS = 480;
const SNAP_SCROLL_IDLE_MS = 220;
const SNAP_MS_PER_PX = 1.15;
const SNAP_MS_MIN = 220;
const SNAP_MS_MAX = 700;
const WARP_ARC_GAIN = 60;

const FLAT_MAX = 3;
const HERO_POST = { x: 0, y: 0, z: 0, r: 0, s: 1 };
const FLAT_POSTS_WIDE = [
  { x: 17.5, y: -1.2, z: -8, r: -0.5, s: 0.5 },
  { x: -20, y: -1.8, z: -12, r: 0.42, s: 0.42 },
  { x: 25.5, y: -2.6, z: -17, r: -0.62, s: 0.35 },
];
const FLAT_POSTS_TALL = [
  { x: -3.4, y: 15.4, z: -12, r: -0.32, s: 0.48 },
  { x: 4.6, y: -11, z: -8, r: 0.34, s: 0.47 },
  { x: -5.5, y: 25, z: -26, r: -0.36, s: 0.34 },
];
const PARK = { x: 0, y: -3, z: -34, r: 0, s: 0.22 };

const mkPosts = (n: number, tall: boolean) => {
  const posts = [HERO_POST];
  const flats = tall ? FLAT_POSTS_TALL : FLAT_POSTS_WIDE;
  const maxFlats = Math.min(FLAT_MAX, n - 1);
  for (let i = 0; i < maxFlats; i++) posts.push(flats[i]);
  return posts;
};

interface PlaceholderTexture {
  c: HTMLCanvasElement;
  x: CanvasRenderingContext2D;
  tex: THREE.CanvasTexture;
  W: number;
  H: number;
}

interface Take {
  k: "vid" | "img";
  src: string | null;
  label: string;
  front: THREE.MeshBasicMaterial;
  ph: PlaceholderTexture;
  grp: THREE.Group;
  mesh: THREE.Mesh;
  video?: HTMLVideoElement;
  vtex?: THREE.VideoTexture;
  imgTex?: THREE.Texture;
  _blink?: number;
}

interface Pose {
  pos: THREE.Vector3;
  rotY: number;
  s: number;
}

interface SwapItem {
  g: THREE.Group;
  a: Pose;
  b: Pose;
  bulge: number;
}

interface Station {
  g: THREE.Group;
  takes: Take[];
  postOf: number[];
  posts: Pose[] | null;
  park?: Pose;
  swap: { t0: number; dur: number; items: SwapItem[] } | null;
  sideMat: THREE.MeshBasicMaterial;
}

interface Elements {
  root?: HTMLElement;
  sticky?: HTMLElement;
  wrap?: HTMLElement;
  header?: HTMLElement;
  prog?: HTMLElement;
  outro?: HTMLElement;
  rail?: HTMLElement;
  col?: HTMLElement;
  sceneStats?: HTMLElement;
  heads?: HTMLElement[];
  exps?: HTMLElement[];
  takes?: Array<HTMLElement | null>;
  ctas?: HTMLAnchorElement[];
  outroCta?: HTMLAnchorElement;
}

export const mountProjectsDolly: ToyMount<Props> = (root, props) => {
  const section = root;
  const D = projectsData;
  const pickCleanups: Array<() => void> = [];
  let activeI: number | null = null;
  const dwell = createDwellReporter(section, "project_viewed", "project");

  const projectSlug = (i: number) =>
    els.exps?.[i]
      ?.querySelector<HTMLElement>("[data-cgd-goal-project]")
      ?.getAttribute("data-cgd-goal-project") ?? null;

  let alive = true;
  let offscreen = false;
  let heroIdx = D.map(() => 0);

  let dockedI: number | null = null;
  let hoverSi: number | null = null;
  let hoverTi: number | null = null;

  let p = 0;
  let sm = 0;
  let roll = 0;
  let fovNow = 42;
  let creep = 0;

  const par = { x: 0, y: 0, tx: 0, ty: 0 };
  let lastUser = 0;
  let lastScrollEvt = 0;
  let _snapping = false;
  let scrollDir = 0;
  let _pPrev: number | null = null;

  let snapAbort: (() => void) | null = null;
  let _sw: { x: number; y: number } | null = null;

  let _lt: number | undefined;
  let _resize = false;
  let _rebuildAt: number | null = null;
  let _scrollerCache: Element | null = null;
  let narrow = false;
  let lift = 0;

  const els: Elements = {};

  let renderer: THREE.WebGLRenderer | null = null;
  let scene: THREE.Scene | null = null;
  let camera: THREE.PerspectiveCamera | null = null;
  let ray: THREE.Raycaster | null = null;
  let ro: ResizeObserver | null = null;

  let slabGeo: THREE.BoxGeometry | null = null;
  let pickables: THREE.Mesh[] = [];
  let stations: Station[] = [];
  let dust: THREE.Points | null = null;
  let streaks: THREE.LineSegments | null = null;
  let trackLine: THREE.Line | null = null;

  let camCurve: THREE.CatmullRomCurve3 | null = null;
  let arcStops: number[] = [];
  let segB: number[] = [];
  let lookB: THREE.Vector3[] = [];
  let lookM: THREE.Vector3[] = [];
  let fovB: number[] = [];
  let rollGain: number[] = [];
  let fogN = 60;
  let fogF = 175;

  let streakN = 0;
  let _stHead: Float32Array = new Float32Array(0);
  let _stW: Float32Array = new Float32Array(0);

  let _vc: THREE.Vector3;
  let _vl: THREE.Vector3;
  let _bodyCol: THREE.Color;
  let _voidCol: THREE.Color;

  let _rowO: number[] = [];
  let _panelI: number | null = null;
  let _railShift = 0;

  let _fV: number | null = null;
  let _warp: number | null = null;
  let _px: number | undefined;

  let streakGeo: THREE.BufferGeometry | null = null;

  const onScroll = () => {
    lastScrollEvt = performance.now();
  };

  const onUser = () => {
    lastUser = performance.now();
    if (snapAbort) snapAbort();
  };

  const onMove = (e: PointerEvent) => {
    const s = els.sticky;
    if (!s) return;
    const r = s.getBoundingClientRect();
    if (r.width < 2) return;
    par.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    par.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    if (ray && renderer) {
      const hit = castAt(e);
      hoverSi = hit ? hit.si : null;
      hoverTi = hit ? hit.ti : null;
      renderer.domElement.style.cursor = hit ? "pointer" : "";
    }
  };

  const onKey = (e: KeyboardEvent) => {
    if (dockedI == null) return;
    if (e.key === "ArrowRight") cycle(1);
    else if (e.key === "ArrowLeft") cycle(-1);
  };

  const onTS = (e: TouchEvent) => {
    const t = e.touches[0];
    _sw = { x: t.clientX, y: t.clientY };
  };

  const onTE = (e: TouchEvent) => {
    if (!_sw) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - _sw.x;
    const dy = t.clientY - _sw.y;
    _sw = null;
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      cycle(dx < 0 ? 1 : -1);
    }
  };

  function phTex(label: string): PlaceholderTexture {
    const W = PLACEHOLDER_W;
    const H = PLACEHOLDER_H;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const x = c.getContext("2d")!;
    x.fillStyle = FACE;
    x.fillRect(0, 0, W, H);
    x.strokeStyle = PLACEHOLDER_STROKE;
    x.lineWidth = PLACEHOLDER_LINE;
    const mg = PLACEHOLDER_MARGIN;
    const t = PLACEHOLDER_TICK;
    [
      [mg, mg, 1, 1],
      [W - mg, mg, -1, 1],
      [mg, H - mg, 1, -1],
      [W - mg, H - mg, -1, -1],
    ].forEach(([cx, cy, sx, sy]) => {
      x.beginPath();
      x.moveTo(cx + sx * t, cy);
      x.lineTo(cx, cy);
      x.lineTo(cx, cy + sy * t);
      x.stroke();
    });
    x.fillStyle = PLACEHOLDER_LABEL_COLOR;
    x.font = PLACEHOLDER_LABEL_SIZE + 'px "JetBrains Mono", monospace';
    try {
      x.letterSpacing = PLACEHOLDER_LABEL_TRACKING + "px";
    } catch (e) {}
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText(label.toUpperCase(), W / 2, H / 2);

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = renderer!.capabilities.getMaxAnisotropy();
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    return { c, x, tex, W, H };
  }

  function drawBlink(en: Take, lit: boolean) {
    const { x, tex, W } = en.ph;
    const bx = W - PLACEHOLDER_MARGIN - BLINK_SIZE;
    const by = PLACEHOLDER_MARGIN + PLACEHOLDER_TICK + BLINK_GAP;
    x.fillStyle = lit ? BLINK_COLOR : FACE;
    x.fillRect(bx, by, BLINK_SIZE, BLINK_SIZE);
    tex.needsUpdate = true;
  }

  function crop(tex: THREE.Texture, iw: number, ih: number) {
    const R = 1.6;
    const r = iw / ih;
    if (r > R) {
      tex.repeat.set(R / r, 1);
      tex.offset.set((1 - R / r) / 2, 0);
    } else {
      tex.repeat.set(1, r / R);
      tex.offset.set(0, (1 - r / R) / 2);
    }
  }

  function mkVideo(en: Take) {
    const v = document.createElement("video");
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.crossOrigin = "anonymous";
    v.preload = "auto";
    v.src = en.src || "";
    const t = new THREE.VideoTexture(v);
    t.colorSpace = THREE.SRGBColorSpace;
    v.addEventListener("loadedmetadata", () =>
      crop(t, v.videoWidth, v.videoHeight),
    );
    v.addEventListener(
      "playing",
      () => {
        if (en.front.map !== t) en.front.map = t;
      },
      { once: true },
    );
    en.video = v;
    en.vtex = t;
  }

  function syncVideos() {
    (stations || []).forEach((st, si) =>
      st.takes.forEach((en, ti) => {
        if (en.k !== "vid" || !en.src) return;
        const should = alive && si === dockedI && heroIdx[si] === ti;
        if (should) {
          if (!en.video) mkVideo(en);
          en.video!.play().catch(() => {});
        } else if (en.video && !en.video.paused) en.video.pause();
      }),
    );
  }

  function buildPath() {
    const wrap = els.wrap;
    if (!wrap) return;

    const viewH = Math.max(1, wrap.clientHeight);
    const aspect = Math.max(0.3, wrap.clientWidth / viewH);
    const n = narrow;
    const reserve = panelReserve();
    const stageH = Math.max(0.4, 1 - reserve / viewH);
    const vh41 = Math.tan((20.5 * Math.PI) / 180);
    let tanV = vh41;
    let th = vh41 * aspect;
    const fW = n ? 0.92 : 0.46;
    const fH = n ? 0.52 : 0.52;
    let d = Math.max(15 / (fW * th), 9.375 / (fH * vh41 * stageH));
    let fovD = 41;

    if (d > 56) {
      d = 56;
      tanV = Math.min(
        Math.tan((31 * Math.PI) / 180),
        Math.max(vh41, 15 / (fW * 56 * aspect)),
      );
      fovD = (2 * Math.atan(tanV) * 180) / Math.PI;
      th = tanV * aspect;
    }

    lift = (reserve / 2) * ((2 * tanV * d) / viewH);

    const ox = n ? 0 : 4;
    const xs = Math.max(0.5, Math.min(1.15, th / 0.665));
    const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    const M = (x: number, y: number, z: number) => V(x * xs, y, d + z);
    const nSt = D.length;
    const last = nSt - 1;
    const dockPts = D.map((_, i) => V(SX[i] + ox, 5, SZ(i) + d));
    const camPts = [M(6, 7, 26)];
    D.forEach((_, i) => {
      camPts.push(dockPts[i]);
      if (i < last) {
        const z0 = SZ(i);
        if (i % 2 === 0) {
          camPts.push(M(29, 1.5, z0 - 52));
        } else {
          camPts.push(M(-6, 12, z0 - 20));
          camPts.push(M(-16, 26, z0 - 50));
        }
      }
    });
    camPts.push(M(18, 22, SZ(last) - 24));
    camPts.push(M(4, 34, 10));

    camCurve = new THREE.CatmullRomCurve3(camPts, false, "catmullrom", 0.5);
    const SPN = 1600;
    const sp = camCurve.getSpacedPoints(SPN);
    const frac = dockPts.map((dpt) => {
      let bi = 0;
      let bd = 1e9;
      for (let j = 0; j <= SPN; j++) {
        const q = sp[j].distanceToSquared(dpt);
        if (q < bd) {
          bd = q;
          bi = j;
        }
      }
      return bi / SPN;
    });

    arcStops = [0, ...frac, 1];

    const ly = n ? 2 : -1.6;
    const lx = n ? 0 : 8;
    lookB = [
      V(6 * xs, -1, -6),
      ...D.map((_, i) => V(SX[i] + lx, ly, SZ(i))),
      V(0, -6, SZ(last) - 120),
    ];
    lookM = [
      V(6 * xs, -1, -16),
      ...D.slice(1).map((_, k) =>
        k % 2 === 0 ? V(20 * xs, -4, SZ(k) - 38) : V(-10 * xs, 2, SZ(k) - 58),
      ),
      V(12 * xs, -6, SZ(last) - 40),
    ];

    fovB = [fovD + 3, ...D.map(() => fovD), 52];
    rollGain = [
      0.8,
      ...D.slice(1).map((_, k) => (k % 2 === 0 ? 1.6 : 1.15)),
      0.9,
    ];

    const legW = [0.72, ...D.slice(1).map(() => 1), 2];
    const raw = arcStops.slice(1).map((s, k) => (s - arcStops[k]) / legW[k]);
    const tot = raw.reduce((s, v) => s + v, 0);
    segB = [0];
    let acc = 0;
    raw.forEach((v) => {
      acc += v / tot;
      segB.push(acc);
    });
    segB[segB.length - 1] = 1;

    fogN = (60 * d) / 49;
    fogF = (175 * d) / 49;

    const trackPts = [];
    for (let j = 0; j <= SPN; j += 8)
      trackPts.push(new THREE.Vector3(sp[j].x, -16.4, sp[j].z));

    if (trackLine) {
      trackLine.geometry.dispose();
      trackLine.geometry = new THREE.BufferGeometry().setFromPoints(trackPts);
    } else {
      trackLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(trackPts),
        new THREE.LineBasicMaterial({
          color: 0xf2f5f4,
          transparent: true,
          opacity: 0.09,
        }),
      );
      scene!.add(trackLine);
    }

    stations.forEach((st, i) => {
      const posts = mkPosts(st.takes.length, n).map((o) => ({
        pos: new THREE.Vector3(o.x, o.y, o.z),
        rotY: o.r,
        s: o.s,
      }));
      st.park = {
        pos: new THREE.Vector3(PARK.x, PARK.y, PARK.z),
        rotY: PARK.r,
        s: PARK.s,
      };

      for (let p = 1; p < posts.length; p++) {
        const po = posts[p];
        const rad = po.s * 17.6 + 2.4;
        for (let it = 0; it < 8; it++) {
          const cx = SX[i] + po.pos.x;
          const cy = 2 + po.pos.y;
          const cz = SZ(i) + po.pos.z;
          let min = 1e9;
          for (let j = 0; j <= SPN; j += 4) {
            const dx = sp[j].x - cx;
            const dy = sp[j].y - cy;
            const dz = sp[j].z - cz;
            const q = dx * dx + dy * dy + dz * dz;
            if (q < min) min = q;
          }
          if (Math.sqrt(min) >= rad) break;
          po.pos.x -= Math.sign(po.pos.x || 1) * 2.2;
          po.pos.z -= 3.2;
        }
      }

      st.posts = posts;
      if (!st.swap) applyPosts(st);
    });
  }

  function applyPosts(st: Station) {
    st.takes.forEach((en, ti) => {
      const p = st.postOf[ti];
      if (p == null || p >= st.posts!.length) {
        en.grp.visible = false;
        return;
      }
      const po = st.posts![p];
      en.grp.visible = true;
      en.grp.position.copy(po.pos);
      en.grp.rotation.y = po.rotY;
      en.grp.scale.setScalar(po.s);
    });
  }

  function panelReserve() {
    const col = els.col;
    if (!narrow || !col) return 0;
    let open = 0;
    let widest = 0;
    (els.exps || []).forEach((el) => {
      open += el.offsetHeight;
      const inner = el.firstElementChild;
      if (inner) widest = Math.max(widest, inner.scrollHeight);
    });
    return Math.max(0, col.offsetHeight - open) + widest;
  }

  function resetRailShift() {
    if (els.rail) els.rail.style.transform = "";
    _railShift = 0;
  }

  function castAt(e: PointerEvent | MouseEvent) {
    const wrap = els.wrap;
    if (!wrap || !camera) return null;
    const r = wrap.getBoundingClientRect();
    if (r.width < 2) return null;
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      return null;
    ray!.setFromCamera(
      new THREE.Vector2(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        -(((e.clientY - r.top) / r.height) * 2 - 1),
      ),
      camera,
    );
    const hit = ray!.intersectObjects(pickables, false)[0];
    return hit ? hit.object.userData : null;
  }

  function poseOf(g: THREE.Group): Pose {
    return { pos: g.position.clone(), rotY: g.rotation.y, s: g.scale.x };
  }

  function restPose(st: Station, ti: number) {
    const p = st.postOf[ti];
    return p >= st.posts!.length ? st.park! : st.posts![p];
  }

  function promote(si: number, ti: number) {
    const st = stations[si];
    const from = heroIdx[si];
    if (!st || !st.posts || ti === from || ti >= st.takes.length) return;

    const inFlight = new Map<THREE.Group, Pose>();
    if (st.swap) {
      st.swap.items.forEach((it) => inFlight.set(it.g, poseOf(it.g)));
      st.swap = null;
    }
    const liveOr = (g: THREE.Group, fallback: Pose) =>
      inFlight.get(g) ?? fallback;

    const nP = st.posts.length;
    const pF = st.postOf[ti];
    const items: SwapItem[] = [];

    if (pF < nP) {
      items.push({
        g: st.takes[ti].grp,
        a: liveOr(st.takes[ti].grp, st.posts[pF]),
        b: st.posts[0],
        bulge: 7,
      });
      items.push({
        g: st.takes[from].grp,
        a: liveOr(st.takes[from].grp, st.posts[0]),
        b: st.posts[pF],
        bulge: -4.5,
      });
      st.postOf[ti] = 0;
      st.postOf[from] = pF;
    } else {
      const pD = nP - 1;
      const evict = st.postOf.findIndex((p) => p === pD);
      items.push({
        g: st.takes[ti].grp,
        a: liveOr(st.takes[ti].grp, st.park!),
        b: st.posts[0],
        bulge: 7,
      });
      items.push({
        g: st.takes[from].grp,
        a: liveOr(st.takes[from].grp, st.posts[0]),
        b: st.posts[pD],
        bulge: -4.5,
      });
      if (evict >= 0 && evict !== from && evict !== ti) {
        items.push({
          g: st.takes[evict].grp,
          a: liveOr(st.takes[evict].grp, st.posts[pD]),
          b: st.park!,
          bulge: -3,
        });
        st.postOf[evict] = nP;
      }
      st.postOf[ti] = 0;
      st.postOf[from] = pD;
    }

    st.takes.forEach((en, i) => {
      const stranded = inFlight.get(en.grp);
      if (!stranded || items.some((it) => it.g === en.grp)) return;
      items.push({ g: en.grp, a: stranded, b: restPose(st, i), bulge: 0 });
    });

    items.forEach((it) => {
      it.g.visible = true;
    });

    st.swap = { t0: performance.now(), dur: 620, items };
    heroIdx = heroIdx.slice();
    heroIdx[si] = ti;
    markTake(si, ti);
    syncVideos();
  }

  function cycle(dir: number) {
    const si = dockedI;
    if (si == null) return;
    const n = D[si].media.length;
    if (n < 2) return;
    lastUser = performance.now();
    promote(si, (heroIdx[si] + dir + n) % n);
  }

  function dockHold() {
    return narrow ? DOCK_HOLD_NARROW : DOCK_HOLD_WIDE;
  }

  function legHold(k: number) {
    const h = dockHold();
    return [k > 0 ? h : 0, k < D.length ? h : 0];
  }

  function legAt(p: number) {
    let k = 0;
    while (k < segB.length - 2 && p > segB[k + 1]) k++;
    const w = segB[k + 1] - segB[k];
    const t = Math.max(0, Math.min(1, w > 0 ? (p - segB[k]) / w : 0));
    const [hIn, hOut] = legHold(k);
    const u = Math.max(0, Math.min(1, (t - hIn) / (1 - hIn - hOut)));
    const s = u - (0.18 * Math.sin(2 * Math.PI * u)) / (2 * Math.PI);
    return [k, u, arcStops[k] + (arcStops[k + 1] - arcStops[k]) * s];
  }

  function dockP(i: number) {
    return segB.length > i + 1 ? segB[i + 1] : 0.5;
  }

  function holdRange(i: number): [number, number] {
    const h = dockHold();
    const dock = dockP(i);
    const next = segB.length > i + 2 ? segB[i + 2] : 1;
    return [dock - h * (dock - segB[i]), dock + h * (next - dock)];
  }

  function restZones(): Array<[number, number]> {
    return [[0, 0], ...D.map((_, i) => holdRange(i)), [1, 1]];
  }

  function snapTarget(at: number, dir: number) {
    const zones = restZones();
    for (const [lo, hi] of zones) if (at >= lo && at <= hi) return at;

    let k = 0;
    zones.forEach(([, hi], i) => {
      if (hi < at) k = i;
    });
    const a = zones[k][1];
    const b = zones[k + 1][0];
    const cut = dir > 0 ? SNAP_BIAS : dir < 0 ? 1 - SNAP_BIAS : 0.5;
    return (at - a) / (b - a) < cut ? a : b;
  }

  function getScroller() {
    if (_scrollerCache && document.contains(_scrollerCache))
      return _scrollerCache;
    let n = els.root!.parentElement;
    while (n) {
      const s = getComputedStyle(n);
      if (
        /(auto|scroll)/.test(s.overflowY) &&
        n.scrollHeight > n.clientHeight + 4
      ) {
        _scrollerCache = n;
        return n;
      }
      if (n === document.documentElement) break;
      n = n.parentElement;
    }
    return (_scrollerCache =
      document.scrollingElement || document.documentElement);
  }

  function scrollMetrics() {
    const root = els.root!;
    const sc = getScroller();
    const r = root.getBoundingClientRect();
    const scale = r.height / root.offsetHeight || 1;
    const max = root.offsetHeight - innerHeight / scale;
    let top = 0;
    let n: Element | null = root;
    while (n) {
      top += (n as HTMLElement).offsetTop || 0;
      n = (n as HTMLElement).offsetParent;
    }
    return { sc, max, top };
  }

  function startSnap(stop: number, fixedDur?: number) {
    if (snapAbort) snapAbort();
    const { sc, max } = scrollMetrics();
    const from = sc.scrollTop;
    const delta = (stop - p) * max;
    if (Math.abs(delta) < 1) return;
    const dur =
      fixedDur ??
      Math.max(
        SNAP_MS_MIN,
        Math.min(SNAP_MS_MAX, Math.abs(delta) * SNAP_MS_PER_PX),
      );
    const t0 = performance.now();
    _snapping = true;
    let raf: number;

    const step = (now: number) => {
      let v = Math.min(1, (now - t0) / dur);
      v = v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
      sc.scrollTop = from + delta * v;
      if (v < 1 && _snapping) raf = requestAnimationFrame(step);
      else {
        _snapping = false;
        snapAbort = null;
      }
    };

    raf = requestAnimationFrame(step);
    snapAbort = () => {
      _snapping = false;
      cancelAnimationFrame(raf);
      snapAbort = null;
    };
  }

  function snapToStation(i: number) {
    if (!segB) return;
    lastUser = performance.now();
    startSnap(dockP(i), 750);
  }

  function markActive(active: number | null) {
    (els.heads || []).forEach((el, i) => {
      if (el) el.dataset.active = String(i === active);
    });
  }

  function markTake(si: number, ti: number) {
    const strip = els.takes?.[si];
    if (!strip) return;
    strip.querySelectorAll<HTMLElement>("[data-dot]").forEach((dot, i) => {
      dot.dataset.on = String(i === ti);
    });
  }

  function mount() {
    const rootEl = root.querySelector<HTMLElement>('[data-ref="root"]');
    const stickyEl = root.querySelector<HTMLElement>('[data-ref="sticky"]');
    const wrapEl = root.querySelector<HTMLElement>('[data-ref="wrap"]');

    if (!rootEl || !stickyEl || !wrapEl) {
      console.error("Required elements not found");
      return;
    }

    els.root = rootEl;
    els.sticky = stickyEl;
    els.wrap = wrapEl;
    els.header =
      root.querySelector<HTMLElement>('[data-ref="header"]') || undefined;
    els.prog =
      root.querySelector<HTMLElement>('[data-ref="prog"]') || undefined;
    els.outro =
      root.querySelector<HTMLElement>('[data-ref="outro"]') || undefined;
    els.rail =
      root.querySelector<HTMLElement>('[data-ref="rail"]') || undefined;
    els.col = root.querySelector<HTMLElement>('[data-ref="col"]') || undefined;
    els.sceneStats =
      root.querySelector<HTMLElement>('[data-ref="sceneStats"]') || undefined;
    els.outroCta =
      root.querySelector<HTMLAnchorElement>('[data-ref="outroCta"]') ||
      undefined;

    els.heads = Array.from(
      root.querySelectorAll<HTMLElement>('[data-ref="heads"]'),
    );
    els.exps = Array.from(
      root.querySelectorAll<HTMLElement>('[data-ref="exps"]'),
    );
    els.ctas = Array.from(
      root.querySelectorAll<HTMLAnchorElement>('[data-ref="ctas"]'),
    );
    els.takes = els.exps.map((el) =>
      el.querySelector<HTMLElement>('[data-ref="takes"]'),
    );
    heroIdx.forEach((ti, si) => markTake(si, ti));

    const bindPick = (el: HTMLElement | undefined, station: number) => {
      if (!el) return;
      const pick = () => snapToStation(station);
      el.addEventListener("click", pick);
      pickCleanups.push(() => el.removeEventListener("click", pick));
    };
    (els.heads || []).forEach(bindPick);
    markActive(activeI);

    addEventListener("scroll", onScroll, { passive: true, capture: true });
    const userEvts = ["wheel", "touchstart", "keydown", "mousedown"];
    userEvts.forEach((ev) =>
      addEventListener(ev as any, onUser, { passive: true }),
    );
    addEventListener("pointermove", onMove as any, { passive: true });
    addEventListener("keydown", onKey);
    addEventListener("touchstart", onTS as any, { passive: true });
    addEventListener("touchend", onTE as any, { passive: true });

    Promise.all([
      document.fonts.load("80px Anton"),
      document.fonts.load('40px "JetBrains Mono"'),
      document.fonts.load("19px Caveat"),
      document.fonts.ready,
    ]).then(() => {
      if (!alive) return;
      build();

      if (renderer && !offscreen) {
        renderer.setAnimationLoop(tick);
      }
    });
  }

  function build() {
    const wrap = els.wrap!;

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    renderer.setSize(wrap.clientWidth, wrap.clientHeight);
    Object.assign(renderer.domElement.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
    });
    wrap.appendChild(renderer.domElement);

    renderer.domElement.addEventListener("click", (e: MouseEvent) => {
      const hit = castAt(e);
      if (!hit) return;
      lastUser = performance.now();
      if (hit.si !== dockedI) {
        snapToStation(hit.si);
        return;
      }
      const post = stations[hit.si].postOf[hit.ti];
      if (post === 0) cycle(1);
      else promote(hit.si, hit.ti);
    });

    scene = new THREE.Scene();
    scene.background = new THREE.Color(VOID);
    scene.fog = new THREE.Fog(VOID, 60, 175);

    camera = new THREE.PerspectiveCamera(
      42,
      wrap.clientWidth / wrap.clientHeight,
      0.1,
      480,
    );
    ray = new THREE.Raycaster();

    const gpts = [];
    for (let x = -56; x <= 56; x += 10) {
      gpts.push(x, -16.5, 44, x, -16.5, -268);
    }
    for (let z = 44; z >= -268; z -= 10) {
      gpts.push(-56, -16.5, z, 56, -16.5, z);
    }

    const ggeo = new THREE.BufferGeometry();
    ggeo.setAttribute("position", new THREE.Float32BufferAttribute(gpts, 3));
    scene.add(
      new THREE.LineSegments(
        ggeo,
        new THREE.LineBasicMaterial({
          color: 0xf2f5f4,
          transparent: true,
          opacity: 0.042,
        }),
      ),
    );

    _bodyCol = new THREE.Color(BODY);
    _voidCol = new THREE.Color(VOID);

    slabGeo = new THREE.BoxGeometry(30, 18.75, 0.8);

    const bitmapLoader = new THREE.ImageBitmapLoader();
    bitmapLoader.setOptions({
      imageOrientation: "flipY",
      premultiplyAlpha: "none",
    });

    pickables = [];
    stations = D.map((p, i) => {
      const g = new THREE.Group();
      g.position.set(SX[i], 2, SZ(i));

      const sideMat = new THREE.MeshBasicMaterial({ color: BODY });
      const takes = p.media.map((m, ti) => {
        const ph = phTex(m.label);
        const front = new THREE.MeshBasicMaterial({
          map: ph.tex,
          toneMapped: false,
        });
        const mesh = new THREE.Mesh(slabGeo!, [
          sideMat,
          sideMat,
          sideMat,
          sideMat,
          front,
          sideMat,
        ]);
        mesh.userData = { si: i, ti };
        pickables.push(mesh);

        const grp = new THREE.Group();
        grp.add(mesh);
        g.add(grp);

        const en: Take = {
          k: m.k as "vid" | "img",
          src: m.src,
          label: m.label,
          front,
          ph,
          grp,
          mesh,
        };

        if (m.k === "img" && m.src) {
          bitmapLoader.load(m.src as string, (bitmap) => {
            if (!alive) {
              bitmap.close();
              return;
            }
            const tx = new THREE.Texture(bitmap);
            tx.colorSpace = THREE.SRGBColorSpace;
            tx.anisotropy = 8;
            tx.needsUpdate = true;
            crop(tx, bitmap.width, bitmap.height);
            en.imgTex = tx;
            en.front.map = tx;
          });
        }

        return en;
      });

      scene!.add(g);

      return {
        g,
        takes,
        postOf: takes.map((_, ti) => ti),
        posts: null,
        swap: null,
        sideMat,
      };
    });

    const dn = 900;
    const dp = new Float32Array(dn * 3);
    for (let k = 0; k < dn; k++) {
      dp[k * 3] = (Math.random() - 0.5) * 110;
      dp[k * 3 + 1] = -14 + Math.random() * 38;
      dp[k * 3 + 2] = 50 - Math.random() * 320;
    }

    const dgeo = new THREE.BufferGeometry();
    dgeo.setAttribute("position", new THREE.BufferAttribute(dp, 3));
    dust = new THREE.Points(
      dgeo,
      new THREE.PointsMaterial({
        color: 0xf2f5f4,
        size: 1.6,
        sizeAttenuation: false,
        transparent: true,
        opacity: 0.15,
        depthWrite: false,
      }),
    );
    dust.visible = props.showDust ?? true;
    scene.add(dust);

    const sn = 760;
    streakN = sn;
    _stHead = new Float32Array(sn * 3);
    _stW = new Float32Array(sn);
    const scol = new Float32Array(sn * 6);

    for (let k = 0; k < sn; k++) {
      const a = Math.random() * Math.PI * 2;
      const r = 13 + Math.pow(Math.random(), 0.7) * 62;
      _stHead[k * 3] = Math.cos(a) * r;
      _stHead[k * 3 + 1] = Math.sin(a) * r * 0.52 + 4;
      _stHead[k * 3 + 2] = 90 - Math.random() * 520;
      const w = (_stW[k] = 0.3 + Math.random() * 0.7);
      scol[k * 6] = w;
      scol[k * 6 + 1] = w;
      scol[k * 6 + 2] = w;
      scol[k * 6 + 3] = 0;
      scol[k * 6 + 4] = 0;
      scol[k * 6 + 5] = 0;
    }

    streakGeo = new THREE.BufferGeometry();
    streakGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(sn * 6), 3),
    );
    streakGeo.setAttribute("color", new THREE.BufferAttribute(scol, 3));
    streaks = new THREE.LineSegments(
      streakGeo,
      new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    streaks.frustumCulled = false;
    scene.add(streaks);

    _vc = new THREE.Vector3();
    _vl = new THREE.Vector3();

    const a = wrap.clientWidth / Math.max(1, wrap.clientHeight);
    narrow = wrap.clientWidth < 780 || a < 0.95;

    buildPath();

    ro = new ResizeObserver(() => {
      _resize = true;
    });
    ro.observe(wrap);
  }

  const tick = (tms: number) => {
    const root = els.root;
    const wrap = els.wrap;

    if (!root || !wrap || !camCurve) return;

    const dt = Math.min(50, Math.max(1, tms - (_lt ?? tms - 16.7)));
    _lt = tms;

    const now = performance.now();

    if (_resize) {
      _resize = false;
      renderer!.setSize(wrap.clientWidth, wrap.clientHeight);
      camera!.aspect = wrap.clientWidth / Math.max(1, wrap.clientHeight);
      camera!.updateProjectionMatrix();
      _rebuildAt = now + 220;
    }

    if (_rebuildAt && now > _rebuildAt) {
      _rebuildAt = null;
      const a = wrap.clientWidth / Math.max(1, wrap.clientHeight);
      const n = wrap.clientWidth < 780 || a < 0.95;
      if (n !== narrow) {
        narrow = n;
        resetRailShift();
      }
      buildPath();
    }

    const r = root.getBoundingClientRect();
    if (
      typeof (window as any).__dollyP !== "number" &&
      (r.bottom < -60 || r.top > innerHeight + 60)
    )
      return;

    const { sc, max, top } = scrollMetrics();
    p = max > 10 ? Math.max(0, Math.min(1, (sc.scrollTop - top) / max)) : 0;

    if (typeof (window as any).__dollyP === "number") {
      p = (window as any).__dollyP;
      sm = p;
    }

    if (!_snapping) {
      const dp = p - (_pPrev ?? p);
      if (Math.abs(dp) > SNAP_DIR_DEADBAND) scrollDir = Math.sign(dp);
    }
    _pPrev = p;

    if (
      (props.snap ?? true) &&
      !_snapping &&
      now - lastScrollEvt > SNAP_SCROLL_IDLE_MS &&
      now - lastUser > SNAP_IDLE_MS
    ) {
      const stop = snapTarget(p, scrollDir);
      if (Math.abs(stop - p) > 0.0015) startSnap(stop);
    }

    const kP = 1 - Math.exp(-dt * 0.0032);
    const err = p - sm;
    if (Math.abs(err) < 0.0002) sm = p;
    else sm += err * (1 - Math.exp(-dt * 0.009));

    par.x += (par.tx - par.x) * kP;
    par.y += (par.ty - par.y) * kP;

    const [lk, lt, f] = legAt(sm) as [number, number, number];
    const cam = camCurve.getPointAt(f, _vc);
    const ease = lt * lt * (3 - 2 * lt);
    const bell = Math.sin(Math.PI * Math.pow(lt, 0.7));
    const look = _vl
      .copy(lookB[lk])
      .lerp(lookB[lk + 1], ease)
      .lerp(lookM[lk], bell * 0.8);

    const o0 = holdRange(D.length - 1)[1];
    const oT = Math.max(0, Math.min(1, (sm - o0) / (1 - o0)));

    const fovT = fovB[lk] + (fovB[lk + 1] - fovB[lk]) * ease + bell * 1.5;
    fovNow += (fovT - fovNow) * (1 - Math.exp(-dt * 0.005));
    if (Math.abs(camera!.fov - fovNow) > 0.01) {
      camera!.fov = fovNow;
      camera!.updateProjectionMatrix();
    }

    const dx = cam.x - (_px ?? cam.x);
    _px = cam.x;
    const rollT = Math.max(
      -0.055,
      Math.min(0.055, -(dx / dt) * 2.2 * rollGain[lk]),
    );
    roll += (rollT - roll) * (1 - Math.exp(-dt * 0.005));

    const S01 = (v: number) => {
      const c = Math.max(0, Math.min(1, v));
      return c * c * (3 - 2 * c);
    };

    let bestI = 0;
    let bestDf = -1;

    stations.forEach((st, i) => {
      const df = Math.max(0, 1 - Math.abs(f - arcStops[i + 1]) / DOCK_ARC);
      if (df > bestDf) {
        bestDf = df;
        bestI = i;
      }

      const bx = Math.max(0, Math.abs(cam.x - SX[i]) - 15);
      const by = Math.max(0, Math.abs(cam.y - 2) - 9.4);
      const bz = Math.max(0, Math.abs(cam.z - SZ(i)) - 0.4);
      const dist = Math.sqrt(bx * bx + by * by + bz * bz);
      const lit = Math.max(S01(df), S01((dist - 42) / 20));
      const near = S01((dist - 1) / 4);

      st.takes.forEach((en, ti) => {
        const post = st.postOf[ti];
        let fct = post === 0 ? 1 : 0.95;
        if (hoverSi === i && hoverTi === ti && post !== 0) fct = 1.06;
        en.front.color.setScalar(
          (0.05 + 0.95 * lit) * fct * near * (1 - oT * 0.8),
        );
      });

      if (st.sideMat)
        st.sideMat.color
          .copy(_bodyCol)
          .lerp(_voidCol, Math.max(oT * 0.88, 1 - near));

      if (st.swap) {
        const s = st.swap;
        let k = (now - s.t0) / s.dur;
        if (k >= 1) {
          st.swap = null;
          applyPosts(st);
        } else {
          k = Math.max(0, k);
          const e = k * k * k * (k * (k * 6 - 15) + 10);
          s.items.forEach((it) => {
            it.g.position.lerpVectors(it.a.pos, it.b.pos, e);
            it.g.position.z += it.bulge * Math.sin(Math.PI * e);
            it.g.rotation.y = it.a.rotY + (it.b.rotY - it.a.rotY) * e;
            it.g.scale.setScalar(it.a.s + (it.b.s - it.a.s) * e);
          });
        }
      }
    });

    const dNow = bestDf > 0.5 ? bestI : null;
    if (dNow !== dockedI) {
      dockedI = dNow;
      syncVideos();
    }

    if (dockedI != null) {
      const en = stations[dockedI].takes[heroIdx[dockedI]];
      if (en && en.k === "vid" && !en.src) {
        const phase = Math.floor(now / BLINK_PERIOD) % 2;
        if (phase !== en._blink) {
          en._blink = phase;
          drawBlink(en, phase === 1);
        }
      }
    }

    creep += (bestDf * 1.4 - creep) * (1 - Math.exp(-dt * 0.0006));
    camera!.position.set(
      cam.x + par.x * 1.3,
      cam.y - par.y * 0.8 - lift,
      cam.z - creep,
    );
    camera!.lookAt(look.x + par.x * 0.4, look.y - par.y * 0.3 - lift, look.z);
    camera!.rotateZ(roll);

    const E = els;
    const fog = scene!.fog as THREE.Fog;
    fog.far = fogF + 280 * oT;
    fog.near = fogN + 40 * oT;

    const chrome = 1 - oT * 0.95;

    if (E.prog)
      E.prog.style.transform = `${narrow ? "scaleX" : "scaleY"}(${p.toFixed(4)})`;

    if (E.header) {
      const o = Math.max(0, 1 - p / 0.05);
      E.header.style.opacity = o.toFixed(3);
      E.header.style.transform = `translateY(${(-p * 420).toFixed(1)}px)`;
    }

    if (E.exps && E.exps.length) {
      if (!_rowO.length) _rowO = E.exps.map(() => 0);

      if (bestDf > 0.35) _panelI = bestI;
      const panelFrom = holdRange(0)[0] - PANEL_KEEP;
      const panelTo = holdRange(D.length - 1)[1] + PANEL_KEEP;
      if (sm < panelFrom || sm > panelTo) _panelI = null;

      if (_panelI !== activeI) {
        activeI = _panelI;
        markActive(activeI);
        dwell.focus(
          activeI === null ? null : projectSlug(activeI),
          activeI ?? 0,
        );
        if (activeI !== null) section.dataset.active = String(activeI);
      }

      let maxO = 0;
      E.exps.forEach((el, i) => {
        if (!el) return;
        const tgt = (i === _panelI ? 1 : 0) * (1 - oT);
        _rowO[i] += (tgt - _rowO[i]) * (1 - Math.exp(-dt * 0.016));
        if (tgt === 0 && _rowO[i] < 0.04) _rowO[i] = 0;
        else if (tgt > 0 && _rowO[i] > tgt - 0.02) _rowO[i] = tgt;
        const o = _rowO[i];
        if (o > maxO) maxO = o;
        el.style.gridTemplateRows = o.toFixed(4) + "fr";
        el.style.opacity = (o * o).toFixed(3);
        el.style.visibility = o > 0.03 ? "visible" : "hidden";
        el.style.pointerEvents = o > 0.5 && oT < 0.5 ? "auto" : "none";
      });
      if (E.col) E.col.style.opacity = (narrow ? maxO : chrome).toFixed(3);

      if (E.sceneStats) {
        const so = narrow ? 0 : maxO * (1 - oT);
        E.sceneStats.style.opacity = so.toFixed(3);
        E.sceneStats.style.transform = `translateY(${((1 - so) * 14).toFixed(1)}px)`;
      }

      if (!narrow && E.rail && (maxO > 0.001 || _railShift > 0)) {
        const cr = E.col!.getBoundingClientRect();
        const scale = cr.height / Math.max(1, E.col!.offsetHeight) || 1;
        const rb = E.rail!.getBoundingClientRect().bottom;
        const s = Math.max(0, (rb - cr.bottom) / scale + (_railShift || 0));
        _railShift = s;
        E.rail!.style.transform =
          s > 0.5 ? `translateY(${(-s).toFixed(1)}px)` : "";
      }
    }

    if (E.outro) {
      const o = Math.max(0, Math.min(1, (p - 0.93) / 0.055));
      E.outro.style.opacity = o.toFixed(3);
      E.outro.style.pointerEvents = o > 0.5 ? "auto" : "none";
    }

    dust!.position.x = Math.sin(tms * 0.00007) * 2;

    if (_fV == null) _fV = f;
    const vRaw = Math.min(1, Math.abs(f - _fV) * WARP_ARC_GAIN);
    _fV = f;

    if (_warp == null) _warp = 0;
    _warp += (vRaw - _warp) * (vRaw > _warp ? 0.3 : 0.055);

    const on = (props.showDust ?? true) ? 1 - oT : 0;
    const wOn = _warp * on;

    if (streaks) {
      streaks.visible = on > 0.02;
      if (streaks.visible) {
        const pos = streakGeo!.attributes.position.array as Float32Array;
        const base = 2.6 + wOn * 74;
        const drift = Math.sin(tms * 0.00005) * 1.4;
        for (let k = 0; k < streakN; k++) {
          const h = k * 3;
          const o = k * 6;
          const wk = _stW[k];
          const x = _stHead[h] + drift;
          const y = _stHead[h + 1];
          const z = _stHead[h + 2];
          pos[o] = x;
          pos[o + 1] = y;
          pos[o + 2] = z;
          pos[o + 3] = x;
          pos[o + 4] = y;
          pos[o + 5] = z + base * (0.45 + wk);
        }
        streakGeo!.attributes.position.needsUpdate = true;
        (streaks.material as THREE.LineBasicMaterial).opacity =
          (0.13 + wOn * 0.5) * on;
      }
    }

    if (dust)
      (dust.material as THREE.PointsMaterial).opacity =
        (0.17 + wOn * 0.16) * Math.max(0.15, on);

    renderer!.render(scene!, camera!);
  };

  mount();

  return {
    pause() {
      offscreen = true;
      if (renderer) renderer.setAnimationLoop(null);
    },
    resume() {
      offscreen = false;
      if (renderer && alive) renderer.setAnimationLoop(tick);
    },
    destroy() {
      alive = false;
      dwell.destroy();

      pickCleanups.forEach((off) => off());
      pickCleanups.length = 0;

      removeEventListener("scroll", onScroll, { capture: true } as any);
      const userEvts = ["wheel", "touchstart", "keydown", "mousedown"];
      userEvts.forEach((ev) => removeEventListener(ev as any, onUser));
      removeEventListener("pointermove", onMove as any);
      removeEventListener("keydown", onKey);
      removeEventListener("touchstart", onTS as any);
      removeEventListener("touchend", onTE as any);

      if (snapAbort) snapAbort();

      (stations || []).forEach((st) =>
        st.takes.forEach((en) => {
          if (en.video) {
            en.video.pause();
            en.video.removeAttribute("src");
            en.video.load();
          }
        }),
      );

      if (renderer) {
        renderer.setAnimationLoop(null);
        renderer.dispose();
        renderer.forceContextLoss();
      }

      if (ro) ro.disconnect();

      if (slabGeo) slabGeo.dispose();
      if (streakGeo) streakGeo.dispose();

      stations.forEach((st) => {
        st.takes.forEach((en) => {
          if (en.ph.tex) en.ph.tex.dispose();
          if (en.front) en.front.dispose();
          if (en.vtex) en.vtex.dispose();
          if (en.imgTex) {
            const bitmap = en.imgTex.image;
            en.imgTex.dispose();
            if (bitmap instanceof ImageBitmap) bitmap.close();
          }
          if (en.ph.c) en.ph.c.remove?.();
        });
        if (st.sideMat) st.sideMat.dispose();
      });

      if (pickables.length) {
        pickables.forEach((mesh) => {
          mesh.geometry.dispose();
        });
      }

      if (scene) {
        scene.clear();
      }

      if (dust && dust.geometry) dust.geometry.dispose();
      if (dust && dust.material)
        (dust.material as THREE.PointsMaterial).dispose();
      if (streaks && streaks.geometry) streaks.geometry.dispose();
      if (streaks && streaks.material)
        (streaks.material as THREE.LineBasicMaterial).dispose();
      if (trackLine && trackLine.geometry) trackLine.geometry.dispose();
      if (trackLine && trackLine.material)
        (trackLine.material as THREE.Material).dispose();
    },

    __dollySet: (p: number) => {
      (window as any).__dollyP = p;
      tick(performance.now());
      tick(performance.now() + 16);
      tick(performance.now() + 32);
    },
  };
};
