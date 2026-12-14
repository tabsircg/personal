'use client';import { tokenPx } from './chunk-DNLQEQRT.js';
import { UIMotion } from './chunk-B2HIF5MS.js';
import { Button } from './chunk-EAT7SVOQ.js';
import { Icon } from './chunk-TNMQDZEY.js';
import './pagination.css';
import { useRef, useEffect } from 'react';
import { animate } from 'motion/react';
import { jsxs, jsx } from 'react/jsx-runtime';

var pgnTravelPx = null;
function pgnTravel() {
  if (pgnTravelPx == null) pgnTravelPx = tokenPx("--space-2");
  return pgnTravelPx;
}
function pgnFormat(n) {
  return n.toLocaleString("en-US").replace(/,/g, "\u2009");
}
function Pagination({
  label = "Pagination",
  range,
  total = null,
  hasPrev = false,
  hasNext = false,
  onPrev,
  onNext,
  loading = false,
  className = "",
  htmlProps
}) {
  const rangeRef = useRef(null);
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);
  const shownRef = useRef(range);
  const lastDirRef = useRef(0);
  const from = range[0];
  const to = range[1];
  useEffect(() => {
    const pf = shownRef.current[0], pt = shownRef.current[1];
    if (pf === from && pt === to) return;
    const dir = from > pf ? 1 : -1;
    shownRef.current = range;
    animate(rangeRef.current, { x: [dir * pgnTravel(), 0], opacity: [0, 1] }, UIMotion.t.enter);
  }, [from, to]);
  useEffect(() => {
    if (loading || document.activeElement !== document.body) return;
    const d = lastDirRef.current;
    if (d === 1 && !hasNext && hasPrev && prevBtnRef.current) prevBtnRef.current.focus();
    if (d === -1 && !hasPrev && hasNext && nextBtnRef.current) nextBtnRef.current.focus();
  }, [loading, hasPrev, hasNext]);
  const prevBusy = loading && lastDirRef.current === -1;
  const nextBusy = loading && lastDirRef.current === 1;
  return /* @__PURE__ */ jsxs("nav", { className: ("pgn " + className).trim(), "aria-label": label, "aria-busy": loading || void 0, ...htmlProps, children: [
    /* @__PURE__ */ jsx("span", { className: "pgn__readout", "aria-live": "polite", children: /* @__PURE__ */ jsxs("span", { className: "pgn__range", ref: rangeRef, children: [
      /* @__PURE__ */ jsxs("b", { children: [
        pgnFormat(from),
        "-",
        pgnFormat(to)
      ] }),
      total != null ? /* @__PURE__ */ jsxs("span", { className: "pgn__total", children: [
        " of ",
        pgnFormat(total)
      ] }) : null
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "pgn__nav", children: [
      /* @__PURE__ */ jsx(
        Button,
        {
          variant: "ghost",
          size: "sm",
          ref: prevBtnRef,
          className: "pgn__btn pgn__btn--prev",
          loading: prevBusy,
          disabled: !hasPrev || loading,
          htmlProps: { "aria-label": "Previous page" },
          onClick: () => {
            lastDirRef.current = -1;
            if (onPrev) onPrev();
          },
          children: /* @__PURE__ */ jsx(Icon, { name: "caret-left", size: "sm" })
        }
      ),
      /* @__PURE__ */ jsx(
        Button,
        {
          variant: "ghost",
          size: "sm",
          ref: nextBtnRef,
          className: "pgn__btn pgn__btn--next",
          loading: nextBusy,
          disabled: !hasNext || loading,
          htmlProps: { "aria-label": "Next page" },
          onClick: () => {
            lastDirRef.current = 1;
            if (onNext) onNext();
          },
          children: /* @__PURE__ */ jsx(Icon, { name: "caret-right", size: "sm" })
        }
      )
    ] })
  ] });
}

export { Pagination };
//# sourceMappingURL=pagination.js.map
//# sourceMappingURL=pagination.js.map