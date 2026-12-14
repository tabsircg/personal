'use client';import { fireGlint } from './chunk-MCXGCWQ3.js';
import { UIMotion } from './chunk-B2HIF5MS.js';
import { Badge } from './chunk-CCMHPNGT.js';
import './badge.css';
import { useRef, useState, useLayoutEffect, useEffect } from 'react';
import { jsx, jsxs } from 'react/jsx-runtime';

var SM = UIMotion;
var POST_STATUS = {
  draft: { tone: "neutral", label: "Draft" },
  scheduled: { tone: "info", label: "Scheduled" },
  processing: { tone: "warning", label: "Processing", live: true },
  published: { tone: "success", label: "Published" },
  failed: { tone: "danger", label: "Failed" }
};
var TERMINAL = { published: true, failed: true };
function StatusBadge({ status, morph = false, ...rest }) {
  if (!morph) {
    const s = POST_STATUS[status] || POST_STATUS.draft;
    return /* @__PURE__ */ jsx(Badge, { tone: s.tone, dot: true, live: !!s.live, ...rest, children: s.label });
  }
  return /* @__PURE__ */ jsx(StatusMorph, { status, ...rest });
}
function StatusMorph({ status, className = "", ...rest }) {
  const s = POST_STATUS[status] || POST_STATUS.draft;
  const prev = useRef(status);
  const keyRef = useRef(1);
  const labelRef = useRef(null);
  const ghostRef = useRef(null);
  const [words, setWords] = useState([{ key: 0, label: s.label, cls: "" }]);
  const [boxW, setBoxW] = useState();
  useLayoutEffect(() => {
    if (ghostRef.current) setBoxW(ghostRef.current.offsetWidth);
  }, []);
  useEffect(() => {
    if (prev.current === status) return;
    prev.current = status;
    const next = POST_STATUS[status] || POST_STATUS.draft;
    const nk = keyRef.current++;
    const nextW = ghostRef.current?.offsetWidth;
    setWords((ws) => ws.concat({ key: nk, label: next.label, cls: "badge__word--in" }));
    const raf = requestAnimationFrame(
      () => requestAnimationFrame(() => {
        setWords((ws) => ws.map((w) => w.key === nk ? { ...w, cls: "" } : { ...w, cls: "badge__word--out" }));
        if (nextW) setBoxW(nextW);
      })
    );
    const drop = setTimeout(
      () => setWords((ws) => ws.filter((w) => !w.cls.includes("--out"))),
      SM.dur.base * 1e3 + 80
    );
    let stopGlint;
    if (TERMINAL[status] && labelRef.current) {
      const chip = labelRef.current.closest(".badge");
      if (chip) stopGlint = fireGlint(chip);
    }
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(drop);
      stopGlint?.();
    };
  }, [status]);
  return /* @__PURE__ */ jsx(
    Badge,
    {
      tone: s.tone,
      dot: true,
      live: !!s.live,
      className: ["badge--morph", className].filter(Boolean).join(" "),
      ...rest,
      children: /* @__PURE__ */ jsxs("span", { className: "badge__morph", ref: labelRef, style: boxW ? { width: boxW } : void 0, children: [
        /* @__PURE__ */ jsx("span", { className: "badge__ghost", ref: ghostRef, "aria-hidden": "true", children: s.label }),
        words.map((w) => /* @__PURE__ */ jsx("span", { className: ["badge__word", w.cls].filter(Boolean).join(" "), children: w.label }, w.key))
      ] })
    }
  );
}

export { POST_STATUS, StatusBadge };
//# sourceMappingURL=status-badge.js.map
//# sourceMappingURL=status-badge.js.map