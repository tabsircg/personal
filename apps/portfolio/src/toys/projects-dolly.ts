import * as THREE from "three";
import type { ToyMount } from "./types";

type Props = {
  snap: boolean;
  showDust: boolean;
  onActiveChange?: (index: number) => void;
};

export const projectsData = [
  {
    name: "OPEN NOTION",
    year: "2025—26",
    dek: "Realtime collaborative notes, built solo to 100+ users.",
    role: "FOUNDER · SOLO BUILD",
    type: "SAAS",
    status: "BETA",
    url: "opennotion.app",
    cta: "VISIT →",
    href: "#",
    media: [
      { k: "vid" as const, src: null, label: "REALTIME SYNC" },
      { k: "img" as const, src: null, label: "EDITOR" },
      { k: "img" as const, src: null, label: "PRESENCE" },
    ],
    stack: ["NEXT.JS 15", "TRPC", "REDIS", "POSTGRES 16"],
    metrics: [
      { v: "100+", l: "ACTIVE USERS" },
      { v: "180MS", l: "P95 SYNC" },
      { v: "99.9%", l: "12-MO UPTIME" },
    ],
  },
  {
    name: "LEDGERLINE",
    year: "2025",
    dek: "Invoice reconciliation for a fintech back office.",
    role: "CONTRACT · FULL-STACK",
    type: "CLIENT",
    status: "LIVE",
    url: "internal — NDA",
    cta: "DEMO ON A CALL →",
    href: "mailto:hello@tabsircg.com",
    media: [
      { k: "img" as const, src: null, label: "RECON QUEUE" },
      { k: "vid" as const, src: null, label: "MATCH FLOW" },
    ],
    stack: ["REACT 18", "NODE", "BULLMQ", "CLICKHOUSE"],
    metrics: [
      { v: "12K", l: "INVOICES / MO" },
      { v: "40H", l: "SAVED MONTHLY" },
      { v: "0", l: "RECONS MISSED" },
    ],
  },
  {
    name: "ANALYTICS SDK",
    year: "2024—26",
    dek: "Drop-in product analytics. 4.2 kB, cookie-free.",
    role: "AUTHOR · MAINTAINER",
    type: "OPEN SOURCE",
    status: "LIVE",
    url: "github.com/tabsir/analytics-sdk",
    cta: "SOURCE →",
    href: "#",
    media: [
      { k: "img" as const, src: null, label: "DASHBOARD" },
      { k: "vid" as const, src: null, label: "LIVE INGEST" },
      { k: "img" as const, src: null, label: "DOCS" },
    ],
    stack: ["TYPESCRIPT", "KAFKA", "CLICKHOUSE", "ROLLUP"],
    metrics: [
      { v: "4.2KB", l: "GZIP FOOTPRINT" },
      { v: "38MS", l: "P75 INIT" },
      { v: "9", l: "SITES IN PROD" },
    ],
  },
  {
    name: "PREMIUM-DS",
    year: "2024",
    dek: "A component kit teams license instead of rebuilding.",
    role: "DESIGNER · AUTHOR",
    type: "PRODUCT",
    status: "LIVE",
    url: "premium-ds.dev",
    cta: "VISIT →",
    href: "#",
    media: [
      { k: "img" as const, src: null, label: "COMPONENT GRID" },
      { k: "img" as const, src: null, label: "TOKEN STUDIO" },
      { k: "vid" as const, src: null, label: "THEME SWITCH" },
    ],
    stack: ["REACT 18", "RADIX", "STORYBOOK", "FIGMA API"],
    metrics: [
      { v: "120+", l: "COMPONENTS" },
      { v: "AA", l: "WCAG ACROSS KIT" },
      { v: "3", l: "TEAMS LICENSED" },
    ],
  },
];

const STOPS = [0.18, 0.4, 0.62, 0.84];
const SX = [0, 14, -14, 10];
const SZ = (i: number) => -70 * i;

const VOID = 0x06070a;
const BODY = 0x1a2029;
const FACE = "#0C1015";

const FLAT_MAX = 3;
const HERO_POST = { x: 0, y: 0, z: 0, r: 0, s: 1 };
const FLAT_POSTS = [
  { x: 17.5, y: -1.2, z: -8, r: -0.5, s: 0.5 },
  { x: -20, y: -1.8, z: -12, r: 0.42, s: 0.42 },
  { x: 25.5, y: -2.6, z: -17, r: -0.62, s: 0.35 },
];
const PARK = { x: 0, y: -3, z: -34, r: 0, s: 0.22 };

const mkPosts = (n: number) => {
  const posts = [HERO_POST];
  const maxFlats = Math.min(FLAT_MAX, n - 1);
  for (let i = 0; i < maxFlats; i++) posts.push(FLAT_POSTS[i]);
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
  _tc?: number;
}

interface Station {
  g: THREE.Group;
  takes: Take[];
  postOf: number[];
  posts: Array<{ pos: THREE.Vector3; rotY: number; s: number }> | null;
  park?: { pos: THREE.Vector3; rotY: number; s: number };
  swap: {
    t0: number;
    dur: number;
    items: Array<{
      g: THREE.Group;
      a: { pos: THREE.Vector3; rotY: number; s: number };
      b: { pos: THREE.Vector3; rotY: number; s: number };
      bulge: number;
    }>;
  } | null;
  textFade: THREE.MeshBasicMaterial[];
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
  mininav?: HTMLElement;
  sceneStats?: HTMLElement;
  hints?: HTMLElement[];
  arrows?: SVGElement[];
  heads?: HTMLElement[];
  exps?: HTMLElement[];
  stacks?: HTMLElement[];
  ctas?: HTMLAnchorElement[];
  outroCta?: HTMLAnchorElement;
}

export const mountProjectsDolly: ToyMount<Props> = (root, props) => {
  const D = projectsData;
  const pickCleanups: Array<() => void> = [];
  let activeI = 0;

  let alive = true;
  let offscreen = false;
  let heroIdx = [0, 0, 0, 0];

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

  let snapAbort: (() => void) | null = null;
  let _sw: { x: number; y: number } | null = null;

  let _lt: number | undefined;
  let _resize = false;
  let _rebuildAt: number | null = null;
  let _scrollerCache: Element | null = null;
  let narrow = false;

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
  let _dockO = 0;
  let _railShift = 0;

  let _bind: (number | null)[] = [];
  let _hop: number[] = [];
  let _bkey: string | null = null;
  let _vh: THREE.Vector3 | null = null;
  let _vw: THREE.Vector3 | null = null;

  let _smV: number | null = null;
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

  function phTex(
    si: number,
    ti: number,
    m: { k: string; src: string | null },
  ): PlaceholderTexture {
    const W = 1440;
    const H = 900;
    const c = document.createElement("canvas");
    c.width = W * 2;
    c.height = H * 2;
    const x = c.getContext("2d")!;
    x.scale(2, 2);
    x.fillStyle = FACE;
    x.fillRect(0, 0, W, H);
    x.strokeStyle = "rgba(242,245,244,.09)";
    x.lineWidth = 2;
    const mg = 44;
    const t = 34;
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
    x.fillStyle = "rgba(242,245,244,.34)";
    x.font = '28px "JetBrains Mono", monospace';
    try {
      x.letterSpacing = "6px";
    } catch (e) {}
    x.textAlign = "left";
    x.textBaseline = "alphabetic";
    x.fillText(
      "SHOT " +
        String(si + 1).padStart(2, "0") +
        " · TAKE " +
        String(ti + 1).padStart(2, "0") +
        " — PENDING 1440×900 · " +
        (m.k === "vid" ? "MP4" : "PNG"),
      mg + 4,
      H - mg - 6,
    );
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = renderer!.capabilities.getMaxAnisotropy();
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    return { c, x, tex, W, H };
  }

  function drawTC(en: Take, now: number) {
    const { x, tex, W } = en.ph;
    x.fillStyle = FACE;
    x.fillRect(W - 390, 32, 350, 56);
    x.font = '26px "JetBrains Mono", monospace';
    try {
      x.letterSpacing = "4px";
    } catch (e) {}
    x.textAlign = "right";
    x.textBaseline = "middle";
    x.fillStyle = "rgba(242,245,244,.4)";
    const fr = Math.floor((now / 1000) * 24) % 24;
    const s = Math.floor(now / 1000) % 60;
    const mn = Math.floor(now / 60000) % 60;
    const pad2 = (n: number) => String(n).padStart(2, "0");
    x.fillText(
      "TC 00:" + pad2(mn) + ":" + pad2(s) + ":" + pad2(fr),
      W - 48,
      60,
    );
    if (Math.floor(now / 800) % 2) x.fillRect(W - 322, 54, 10, 10);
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

  function tex(
    w: number,
    h: number,
    draw: (x: CanvasRenderingContext2D, w: number, h: number) => void,
    crisp?: boolean,
  ) {
    const c = document.createElement("canvas");
    c.width = w * 2;
    c.height = h * 2;
    const x = c.getContext("2d")!;
    x.scale(2, 2);
    draw(x, w, h);
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = renderer!.capabilities.getMaxAnisotropy();
    t.colorSpace = THREE.SRGBColorSpace;
    if (crisp) {
      t.generateMipmaps = false;
      t.minFilter = THREE.LinearFilter;
    }
    return t;
  }

  function textTex(
    w: number,
    h: number,
    fs: number,
    text: string,
    color: string,
    opts: { anton?: boolean; ls?: number; align?: string; inset?: number } = {},
  ) {
    return tex(
      w,
      h,
      (x) => {
        x.fillStyle = color;
        x.font =
          fs + "px " + (opts.anton ? "Anton" : '"JetBrains Mono", monospace');
        try {
          x.letterSpacing = (opts.ls ?? 4) + "px";
        } catch (e) {}
        x.textAlign = (opts.align || "center") as CanvasTextAlign;
        x.textBaseline = "middle";
        x.fillText(
          text,
          opts.align === "left" ? (opts.inset ?? 12) : w / 2,
          h / 2 + (opts.anton ? fs * 0.04 : 0),
        );
      },
      true,
    );
  }

  function buildPath() {
    const wrap = els.wrap;
    if (!wrap) return;

    const aspect = Math.max(
      0.3,
      wrap.clientWidth / Math.max(1, wrap.clientHeight),
    );
    const n = narrow;
    const vh41 = Math.tan((20.5 * Math.PI) / 180);
    let th = vh41 * aspect;
    const fW = n ? 0.84 : 0.46;
    const fH = n ? 0.46 : 0.52;
    let d = Math.max(15 / (fW * th), 9.375 / (fH * vh41));
    let fovD = 41;

    if (d > 56) {
      d = 56;
      const tanV = Math.min(
        Math.tan((31 * Math.PI) / 180),
        Math.max(vh41, 15 / (fW * 56 * aspect)),
      );
      fovD = (2 * Math.atan(tanV) * 180) / Math.PI;
      th = tanV * aspect;
    }

    const ox = n ? 0 : 4;
    const xs = Math.max(0.5, Math.min(1.15, th / 0.665));
    const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    const M = (x: number, y: number, z: number) => V(x * xs, y, d + z);
    const dockPts = D.map((_, i) => V(SX[i] + ox, 5, SZ(i) + d));
    const camPts = [
      M(6, 7, 26),
      dockPts[0],
      M(29, 1.5, -52),
      dockPts[1],
      M(-6, 12, -90),
      M(-16, 26, -120),
      dockPts[2],
      M(4, 6, -176),
      dockPts[3],
      M(18, 22, -234),
      M(4, 34, 10),
    ];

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

    arcStops = [0, frac[0], frac[1], frac[2], frac[3], 1];

    const ly = n ? -4 : -1.6;
    const lx = n ? 0 : 8;
    lookB = [
      V(6 * xs, -1, -6),
      V(SX[0] + lx, ly, SZ(0)),
      V(SX[1] + lx, ly, SZ(1)),
      V(SX[2] + lx, ly, SZ(2)),
      V(SX[3] + lx, ly, SZ(3)),
      V(0, -6, -120),
    ];
    lookM = [
      V(6 * xs, -1, -16),
      V(20 * xs, -4, -38),
      V(-10 * xs, 2, -128),
      V(12 * xs, 0, -152),
      V(12 * xs, -6, -190),
    ];

    fovB = [fovD + 3, fovD, fovD, fovD, fovD, 52];
    rollGain = [0.8, 1.6, 1, 1.3, 0.9];

    const legW = [0.72, 1, 1, 1, 2];
    const raw = arcStops.slice(1).map((s, k) => (s - arcStops[k]) / legW[k]);
    const tot = raw.reduce((s, v) => s + v, 0);
    segB = [0];
    let acc = 0;
    raw.forEach((v) => {
      acc += v / tot;
      segB.push(acc);
    });
    segB[5] = 1;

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
      const posts = mkPosts(st.takes.length).map((o) => ({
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

  function layoutDOM() {
    const n = narrow;
    const E = els;
    if (!E.col) return;
    const c = E.col.style;
    if (n) {
      c.left = "4.5vw";
      c.right = "4.5vw";
      c.top = "auto";
      c.bottom = "clamp(10px, 2.2cqw, 18px)";
      c.width = "auto";
      c.padding = "clamp(11px, 2.4cqw, 18px)";
      c.background = "rgba(6,7,10,.85)";
      c.border = "1px solid rgba(242,245,244,.08)";
      if (E.rail) E.rail.style.transform = "";
      _railShift = 0;
    } else {
      c.left = "auto";
      c.right = "6.25vw";
      c.top = "clamp(26px, min(8vh, 5.2cqw), 92px)";
      c.bottom = "clamp(26px, min(8vh, 5.2cqw), 92px)";
      c.width = "clamp(232px, 22cqw, 358px)";
      c.padding = "0";
      c.background = "none";
      c.border = "none";
      c.borderLeft = "1px solid rgba(242,245,244,.11)";
      c.opacity = "1";
    }
    (E.heads || []).forEach((el) => {
      if (el) el.style.display = n ? "none" : "grid";
    });
    (E.stacks || []).forEach((el) => {
      if (el) el.style.display = n ? "none" : "flex";
    });
    if (E.prog) E.prog.style.display = n ? "none" : "block";
    if (E.mininav) E.mininav.style.display = n ? "flex" : "none";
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

  function promote(si: number, ti: number) {
    const st = stations[si];
    const from = heroIdx[si];
    if (!st || !st.posts || ti === from || ti >= st.takes.length) return;
    if (st.swap) {
      st.swap = null;
      applyPosts(st);
    }

    const nP = st.posts.length;
    const pF = st.postOf[ti];
    const items: Array<{
      g: THREE.Group;
      a: { pos: THREE.Vector3; rotY: number; s: number };
      b: { pos: THREE.Vector3; rotY: number; s: number };
      bulge: number;
    }> = [];

    if (pF < nP) {
      items.push({
        g: st.takes[ti].grp,
        a: st.posts[pF],
        b: st.posts[0],
        bulge: 7,
      });
      items.push({
        g: st.takes[from].grp,
        a: st.posts[0],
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
        a: st.park!,
        b: st.posts[0],
        bulge: 7,
      });
      items.push({
        g: st.takes[from].grp,
        a: st.posts[0],
        b: st.posts[pD],
        bulge: -4.5,
      });
      if (evict >= 0 && evict !== from && evict !== ti) {
        items.push({
          g: st.takes[evict].grp,
          a: st.posts[pD],
          b: st.park!,
          bulge: -3,
        });
        st.postOf[evict] = nP;
      }
      st.postOf[ti] = 0;
      st.postOf[from] = pD;
    }

    items.forEach((it) => {
      it.g.visible = true;
    });

    st.swap = { t0: performance.now(), dur: 620, items };
    heroIdx = heroIdx.slice();
    heroIdx[si] = ti;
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

  function legAt(p: number) {
    let k = 0;
    while (k < 4 && p > segB[k + 1]) k++;
    const w = segB[k + 1] - segB[k];
    let t = Math.max(0, Math.min(1, w > 0 ? (p - segB[k]) / w : 0));
    const s = t - (0.18 * Math.sin(2 * Math.PI * t)) / (2 * Math.PI);
    return [k, t, arcStops[k] + (arcStops[k + 1] - arcStops[k]) * s];
  }

  function dockP(i: number) {
    return segB ? segB[i + 1] : STOPS[i];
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

  function startSnap(stop: number, dur = 640) {
    if (snapAbort) snapAbort();
    const { sc, max } = scrollMetrics();
    const from = sc.scrollTop;
    const delta = (stop - p) * max;
    if (Math.abs(delta) < 1) return;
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

  function markActive(active: number) {
    (els.heads || []).forEach((el, i) => {
      if (el) el.dataset.active = String(i === active);
    });
    navTicks().forEach((el, i) => {
      el.dataset.active = String(i === active);
    });
  }

  function navTicks() {
    return els.mininav
      ? Array.from(els.mininav.children).filter(
          (el): el is HTMLElement => el instanceof HTMLElement,
        )
      : [];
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
    els.mininav =
      root.querySelector<HTMLElement>('[data-ref="mininav"]') || undefined;
    els.sceneStats =
      root.querySelector<HTMLElement>('[data-ref="sceneStats"]') || undefined;
    els.outroCta =
      root.querySelector<HTMLAnchorElement>('[data-ref="outroCta"]') ||
      undefined;

    els.hints = Array.from(
      root.querySelectorAll<HTMLElement>('[data-ref="hints"]'),
    );
    els.arrows = Array.from(
      root.querySelectorAll<SVGElement>('[data-ref="arrows"]'),
    );
    els.heads = Array.from(
      root.querySelectorAll<HTMLElement>('[data-ref="heads"]'),
    );
    els.exps = Array.from(
      root.querySelectorAll<HTMLElement>('[data-ref="exps"]'),
    );
    els.stacks = Array.from(
      root.querySelectorAll<HTMLElement>('[data-ref="stacks"]'),
    );
    els.ctas = Array.from(
      root.querySelectorAll<HTMLAnchorElement>('[data-ref="ctas"]'),
    );

    const bindPick = (el: HTMLElement | undefined, station: number) => {
      if (!el) return;
      const pick = () => snapToStation(station);
      el.addEventListener("click", pick);
      pickCleanups.push(() => el.removeEventListener("click", pick));
    };
    (els.heads || []).forEach(bindPick);
    navTicks().forEach(bindPick);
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

    pickables = [];
    stations = D.map((p, i) => {
      const g = new THREE.Group();
      g.position.set(SX[i], 2, SZ(i));

      const sideMat = new THREE.MeshBasicMaterial({ color: BODY });
      const takes = p.media.map((m, ti) => {
        const ph = phTex(i, ti, m);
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

        if (m.k === "vid" && m.src === null) drawTC(en, 0);

        if (m.k === "img" && m.src) {
          new THREE.TextureLoader().load(m.src as string, (tx) => {
            tx.colorSpace = THREE.SRGBColorSpace;
            tx.anisotropy = 8;
            if (tx.image) crop(tx, tx.image.width, tx.image.height);
            en.front.map = tx;
          });
        }

        return en;
      });

      const urlMat = new THREE.MeshBasicMaterial({
        map: textTex(
          960,
          88,
          30,
          p.url + "   —   " + p.status,
          "rgba(242,245,244,.5)",
          { align: "left", ls: 6, inset: 12 },
        ),
        transparent: true,
        opacity: 0.9,
        toneMapped: false,
        depthWrite: false,
      });
      const urlPl = new THREE.Mesh(new THREE.PlaneGeometry(13.5, 1.24), urlMat);
      urlPl.position.set(-8.25, 10.6, 0.2);
      g.add(urlPl);

      scene!.add(g);

      return {
        g,
        takes,
        postOf: takes.map((_, ti) => ti),
        posts: null,
        swap: null,
        textFade: [urlMat],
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

    layoutDOM();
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
        layoutDOM();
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

    if (
      (props.snap ?? true) &&
      !_snapping &&
      now - lastScrollEvt > 180 &&
      now - lastUser > 260
    ) {
      let best = -1;
      let bd = 1;
      for (let i = 0; i < 4; i++) {
        const q = Math.abs(p - dockP(i));
        if (q < bd) {
          bd = q;
          best = dockP(i);
        }
      }
      if (best >= 0 && bd < 0.075 && bd > 0.0015) startSnap(best);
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

    const o0 = segB[4] + 0.06;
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
      const df = Math.max(0, 1 - Math.abs(sm - dockP(i)) / 0.055);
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

      const ink = lit * near * (1 - oT * 0.8);
      st.textFade.forEach((m) => (m.opacity = (0.07 + df * 0.93) * ink));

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
      if (en && en.k === "vid" && !en.src && now - (en._tc || 0) > 160) {
        en._tc = now;
        drawTC(en, now);
      }
    }

    creep += (bestDf * 1.4 - creep) * (1 - Math.exp(-dt * 0.0006));
    camera!.position.set(
      cam.x + par.x * 1.3,
      cam.y - par.y * 0.8,
      cam.z - creep,
    );
    camera!.lookAt(look.x + par.x * 0.4, look.y - par.y * 0.3, look.z);
    camera!.rotateZ(roll);

    if (bestDf > 0.35 && bestI !== 0) {
    }

    const E = els;
    const fog = scene!.fog as THREE.Fog;
    fog.far = fogF + 280 * oT;
    fog.near = fogN + 40 * oT;

    const chrome = 1 - oT * 0.95;

    if (E.rail) E.rail.style.opacity = String(chrome);
    if (E.col)
      E.col.style.borderLeftColor = `rgba(242,245,244,${(0.11 * chrome).toFixed(3)})`;
    if (E.prog) {
      E.prog.style.transform = `scaleY(${p.toFixed(4)})`;
      E.prog.style.opacity = chrome.toFixed(3);
    }

    if (E.header) {
      const o = Math.max(0, 1 - p / 0.05);
      E.header.style.opacity = o.toFixed(3);
      E.header.style.transform = `translateY(${(-p * 420).toFixed(1)}px)`;
    }

    if (E.exps && E.exps.length) {
      if (!_rowO.length) _rowO = E.exps.map(() => 0);

      if (bestDf > 0.35) _panelI = bestI;
      if (bestDf > 0.35 && bestI !== activeI) {
        activeI = bestI;
        markActive(activeI);
        props.onActiveChange?.(activeI);
      }
      const pFirst = dockP(0);
      const pLast = dockP(D.length - 1);
      if (sm < pFirst - 0.05 || sm > pLast + 0.05) _panelI = null;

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
      _dockO = dockedI != null ? _rowO[dockedI] || 0 : 0;

      if (E.sceneStats) {
        const so = narrow ? 0 : maxO * (1 - oT);
        E.sceneStats.style.opacity = so.toFixed(3);
        E.sceneStats.style.transform = `translateY(${((1 - so) * 14).toFixed(1)}px)`;
      }

      if (narrow && E.col) E.col.style.opacity = maxO.toFixed(3);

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

    if (E.hints && E.hints.length) {
      const st = dockedI != null ? stations[dockedI] : null;
      const dockO = _dockO || 0;
      const N = E.hints.length;
      if (!_bind.length || _bind.length !== N) {
        _bind = new Array(N).fill(null);
        _hop = new Array(N).fill(0);
      }

      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      const u = _vh || (_vh = new THREE.Vector3());
      const wc = _vw || (_vw = new THREE.Vector3());

      const P = (x: number, y: number, z: number) => {
        u.set(x, y, z).project(camera!);
        return { x: (u.x * 0.5 + 0.5) * w, y: (-u.y * 0.5 + 0.5) * h, z: u.z };
      };

      const boxes: Array<{
        dist: number;
        ok: boolean;
        l: number;
        r: number;
        t: number;
        b: number;
        tl: { x: number; y: number; z: number };
        tr: { x: number; y: number; z: number };
      }> = [];

      if (st)
        st.takes.forEach((en, k) => {
          if (!en.grp.visible) return;
          en.grp.getWorldPosition(wc);
          const sc = en.grp.scale.x;
          const ry = en.grp.rotation.y;
          const ex = 15 * sc * Math.cos(ry);
          const ez = -15 * sc * Math.sin(ry);
          const hy = 9.375 * sc;
          const a1 = P(wc.x - ex, wc.y + hy, wc.z - ez);
          const a2 = P(wc.x + ex, wc.y + hy, wc.z + ez);
          const b1 = P(wc.x - ex, wc.y - hy, wc.z - ez);
          const b2 = P(wc.x + ex, wc.y - hy, wc.z + ez);
          boxes[k] = {
            dist: camera!.position.distanceTo(wc),
            ok: a1.z < 1 && a2.z < 1,
            l: Math.min(a1.x, a2.x, b1.x, b2.x),
            r: Math.max(a1.x, a2.x, b1.x, b2.x),
            t: Math.min(a1.y, a2.y, b1.y, b2.y),
            b: Math.max(a1.y, a2.y, b1.y, b2.y),
            tl: a1.x <= a2.x ? a1 : a2,
            tr: a1.x <= a2.x ? a2 : a1,
          };
        });

      const standby: number[] = [];
      if (st && dockO > 0.04) {
        st.takes.forEach((en, k) => {
          if (
            en.grp.visible &&
            st.postOf[k] > 0 &&
            st.postOf[k] < st.posts!.length
          )
            standby.push(k);
        });
      }

      const bkey = String(dockedI);
      if (bkey !== _bkey) {
        _bkey = bkey;
        _bind.fill(null);
      }

      for (let s = 0; s < N; s++) {
        if (_bind[s] != null && standby.indexOf(_bind[s]!) < 0) _bind[s] = null;
      }

      standby.forEach((k) => {
        if (_bind.indexOf(k) >= 0) return;
        const free = _bind.indexOf(null);
        if (free >= 0) _bind[free] = k;
      });

      const ranked = standby
        .slice()
        .sort((a, b) => boxes[a]!.dist - boxes[b]!.dist);
      const heroB = st && dockedI != null ? boxes[heroIdx[dockedI] ?? 0] : null;
      const heroCx = heroB && heroB.ok ? (heroB.l + heroB.r) / 2 : w / 2;
      const colL = narrow
        ? w - 12
        : (E.col && E.col.offsetLeft
            ? E.col.offsetLeft
            : w - 0.0625 * w - 300) - 12;

      E.hints.forEach((el, s) => {
        if (!el) return;
        const ti = _bind[s];
        const bx = st && ti != null ? boxes[ti] : null;
        let tgt = 0;

        if (bx && bx.ok) {
          if (!(el as any)._m) {
            (el as any)._m = 1;
            (el as any)._w = el.offsetWidth || 86;
            (el as any)._h = el.offsetHeight || 46;
          }

          const hw = (el as any)._w;
          const hh = (el as any)._h;
          const band = bx.t + (bx.b - bx.t) * 0.55;
          let iv: Array<[number, number]> = [[bx.l, bx.r]];

          boxes.forEach((o, k) => {
            if (!o || !o.ok || k === ti || o.dist >= bx.dist) return;
            if (o.b < bx.t - 4 || o.t > band) return;
            const out: Array<[number, number]> = [];
            iv.forEach((sg) => {
              if (o.r <= sg[0] || o.l >= sg[1]) {
                out.push(sg);
                return;
              }
              if (o.l > sg[0]) out.push([sg[0], o.l]);
              if (o.r < sg[1]) out.push([o.r, sg[1]]);
            });
            iv = out;
          });

          const outward = (bx.l + bx.r) / 2 >= heroCx ? 1 : -1;
          let best: { sg: [number, number]; sc: number } | null = null;

          for (const sg of iv) {
            const wid = sg[1] - sg[0];
            if (wid < 44) continue;
            const sc2 =
              wid +
              (Math.sign((sg[0] + sg[1]) / 2 - heroCx) === outward ? 260 : 0);
            if (!best || sc2 > best.sc) best = { sg, sc: sc2 };
          }

          if (best) {
            const ax = (best.sg[0] + best.sg[1]) / 2;
            const span = bx.tr.x - bx.tl.x;
            const tt = Math.max(
              0,
              Math.min(1, span ? (ax - bx.tl.x) / span : 0),
            );
            const ay = bx.tl.y + (bx.tr.y - bx.tl.y) * tt;
            let cx = ax + outward * hw * 0.3;
            let top = ay - 9 - hh;

            const hits = () =>
              boxes.some(
                (o, k) =>
                  o &&
                  o.ok &&
                  k !== ti &&
                  o.dist < bx.dist &&
                  cx - hw / 2 < o.r - 2 &&
                  cx + hw / 2 > o.l + 2 &&
                  top < o.b - 2 &&
                  top + hh > o.t + 2,
              );

            let guard = 0;
            while (hits() && guard++ < 8) {
              const nx = cx + outward * 14;
              if (nx - hw / 2 > 12 && nx + hw / 2 < colL) cx = nx;
              else if (top > 40) top -= 16;
              else break;
            }

            cx = Math.max(hw / 2 + 14, Math.min(colL - hw / 2, cx));
            top = Math.max(24, top);

            if (!hits()) {
              const rank = Math.max(0, ranked.indexOf(ti!));
              const tilt = Math.max(
                -14,
                Math.min(
                  14,
                  (Math.atan2(bx.tr.y - bx.tl.y, span || 1) * 180) / Math.PI,
                ),
              );
              el.style.zIndex = String(20 - rank);
              el.style.transform = `translate3d(${(cx - hw / 2).toFixed(1)}px, ${top.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;

              const arw = E.arrows![s];
              if (arw) {
                const want =
                  (Math.atan2(ay - 3 - (top + hh - 11), ax - cx) * 180) /
                    Math.PI -
                  tilt;
                arw.style.transform =
                  outward > 0
                    ? `rotate(${(want - 138).toFixed(1)}deg)`
                    : `rotate(${(want - 42).toFixed(1)}deg) scaleX(-1)`;
              }

              tgt = dockO * (rank === 0 ? 0.94 : rank === 1 ? 0.8 : 0.68);
            }
          }
        }

        _hop[s] += (tgt - _hop[s]) * (1 - Math.exp(-dt * 0.011));
        el.style.opacity = _hop[s].toFixed(3);
      });
    }

    if (E.outro) {
      const o = Math.max(0, Math.min(1, (p - 0.93) / 0.055));
      E.outro.style.opacity = o.toFixed(3);
      E.outro.style.pointerEvents = o > 0.5 ? "auto" : "none";
    }

    dust!.position.x = Math.sin(tms * 0.00007) * 2;

    if (_smV == null) _smV = sm;
    const vRaw = Math.min(1, Math.abs(sm - _smV) * 42);
    _smV = sm;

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
          if (en.ph.c) en.ph.c.remove?.();
        });
        st.textFade.forEach((m) => {
          if (m.map) m.map.dispose();
          m.dispose();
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
