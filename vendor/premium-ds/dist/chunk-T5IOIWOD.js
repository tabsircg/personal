'use client';import { parse, today, useDayFocus, grid, key, MONTHS, DOW, tzLabel, within, col } from './chunk-WLPDZKS7.js';
import { useGlide, useLayoutSelfHeal, GlidePill } from './chunk-FMDDQ4BK.js';
import { UIMotion } from './chunk-B2HIF5MS.js';
import { Button } from './chunk-EAT7SVOQ.js';
import { Icon } from './chunk-TNMQDZEY.js';
import './date-picker.css';
import { useState, useRef, useId, useEffect } from 'react';
import { animate, motion } from 'motion/react';
import { jsxs, jsx } from 'react/jsx-runtime';

function DtpPanel({ val, commit, min, max, timezone, label, close, slot }) {
  const seed = val ? parse(val) : /* @__PURE__ */ new Date();
  const [view, setView] = useState({ y: seed.getFullYear(), m: seed.getMonth() });
  const [focusKey, setFocusKey] = useState(val || today());
  const daysRef = useRef(null);
  const prevViewRef = useRef(null);
  const uid = useId();
  const pillId = "dtp-pill-" + uid;
  const glide = useGlide(daysRef);
  const healPill = useLayoutSelfHeal();
  const inRange = (key2) => within(key2, min, max);
  function pickDay(key2) {
    if (!inRange(key2)) return;
    armFocus();
    setFocusKey(key2);
    const d = parse(key2);
    goToMonth(d.getFullYear(), d.getMonth());
    commit(key2);
  }
  function goToMonth(y, m) {
    setView((v) => v.y === y && v.m === m ? v : { y, m });
  }
  function nav(dir) {
    const d = new Date(view.y, view.m + dir, 1);
    goToMonth(d.getFullYear(), d.getMonth());
  }
  const now = /* @__PURE__ */ new Date();
  const viewIsCurrent = view.y === now.getFullYear() && view.m === now.getMonth();
  function goToToday() {
    const key2 = today();
    const d = parse(key2);
    armFocus();
    setFocusKey(key2);
    goToMonth(d.getFullYear(), d.getMonth());
  }
  const viewIdx = view.y * 12 + view.m;
  const armFocus = useDayFocus(daysRef, focusKey, viewIdx, '[tabindex="0"]:not(:disabled)');
  useEffect(() => {
    const prev = prevViewRef.current;
    prevViewRef.current = viewIdx;
    const el = daysRef.current;
    if (prev == null || prev === viewIdx || !el) return;
    const dir = viewIdx > prev ? 1 : -1;
    animate(
      el,
      { x: [dir * 16, 0], opacity: [0, 1] },
      { duration: UIMotion.t.enter.duration, ease: UIMotion.t.enter.ease }
    );
  }, [viewIdx]);
  function moveFocus(deltaDays, deltaMonths) {
    const d = parse(focusKey);
    if (deltaMonths) d.setMonth(d.getMonth() + deltaMonths);
    if (deltaDays) d.setDate(d.getDate() + deltaDays);
    const key2 = key(d);
    armFocus();
    setFocusKey(key2);
    goToMonth(d.getFullYear(), d.getMonth());
  }
  function onGridKeyDown(e) {
    const k = e.key;
    if (k === "ArrowLeft") moveFocus(-1, 0);
    else if (k === "ArrowRight") moveFocus(1, 0);
    else if (k === "ArrowUp") moveFocus(-7, 0);
    else if (k === "ArrowDown") moveFocus(7, 0);
    else if (k === "PageUp") moveFocus(0, -1);
    else if (k === "PageDown") moveFocus(0, 1);
    else if (k === "Home") moveFocus(-col(parse(focusKey)), 0);
    else if (k === "End") moveFocus(6 - col(parse(focusKey)), 0);
    else if (k === "Enter" || k === " ") pickDay(focusKey);
    else return;
    e.preventDefault();
  }
  const days = grid(view.y, view.m);
  const todayKey = today();
  const selKey = val || null;
  const gridKeys = days.map(key);
  const tabKey = gridKeys.indexOf(focusKey) >= 0 ? focusKey : selKey && gridKeys.indexOf(selKey) >= 0 ? selKey : gridKeys.indexOf(todayKey) >= 0 ? todayKey : key(new Date(view.y, view.m, 1));
  const prevEnd = key(new Date(view.y, view.m, 0));
  const nextStart = key(new Date(view.y, view.m + 1, 1));
  const canPrev = !min || prevEnd >= min;
  const canNext = !max || nextStart <= max;
  const weeks = [];
  for (let w = 0; w < 6; w++) weeks.push(days.slice(w * 7, w * 7 + 7));
  return /* @__PURE__ */ jsxs("div", { className: "dtp", role: "dialog", "aria-label": label || "Pick a date", children: [
    /* @__PURE__ */ jsxs("div", { className: "dtp__cal", children: [
      /* @__PURE__ */ jsxs("div", { className: "dtp__head", children: [
        /* @__PURE__ */ jsxs("span", { className: "dtp__month", "aria-live": "polite", children: [
          MONTHS[view.m],
          " ",
          /* @__PURE__ */ jsx("span", { className: "dtp__year", children: view.y })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "dtp__navs", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "dtp__nav",
              "aria-label": "Previous month",
              disabled: !canPrev,
              onClick: () => nav(-1),
              children: /* @__PURE__ */ jsx(Icon, { name: "caret-left", size: "sm" })
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "dtp__nav",
              "aria-label": "Go to today",
              disabled: viewIsCurrent,
              onClick: goToToday,
              children: /* @__PURE__ */ jsx(Icon, { name: "calendar-dot", size: "sm" })
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "dtp__nav",
              "aria-label": "Next month",
              disabled: !canNext,
              onClick: () => nav(1),
              children: /* @__PURE__ */ jsx(Icon, { name: "caret-right", size: "sm" })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "dtp__dow", "aria-hidden": "true", children: DOW.map((d) => /* @__PURE__ */ jsx("span", { children: d }, d)) }),
      /* @__PURE__ */ jsxs(
        "div",
        {
          className: "dtp__days",
          ref: daysRef,
          role: "grid",
          "aria-label": "Calendar",
          onKeyDown: onGridKeyDown,
          onPointerLeave: glide.leave,
          children: [
            weeks.map((week, wi) => /* @__PURE__ */ jsx("div", { role: "row", className: "dtp__row", children: week.map((d) => {
              const key2 = key(d);
              const out = d.getMonth() !== view.m;
              const sel = key2 === selKey;
              const cls = [
                "dtp__day",
                out ? "is-out" : "",
                sel ? "is-selected" : "",
                key2 === todayKey ? "is-today" : ""
              ].filter(Boolean).join(" ");
              return /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  role: "gridcell",
                  "data-key": key2,
                  className: cls,
                  disabled: !inRange(key2),
                  tabIndex: key2 === tabKey ? 0 : -1,
                  "aria-selected": sel || void 0,
                  "aria-label": MONTHS[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear(),
                  onClick: () => pickDay(key2),
                  onPointerEnter: (e) => glide.enter(e.currentTarget),
                  children: [
                    sel ? /* @__PURE__ */ jsx(
                      motion.span,
                      {
                        className: "dtp__pill",
                        layoutId: pillId,
                        transition: UIMotion.t.settle,
                        "aria-hidden": "true",
                        ref: healPill.ref,
                        onLayoutAnimationComplete: healPill.onLayoutAnimationComplete
                      }
                    ) : null,
                    /* @__PURE__ */ jsx("span", { className: "dtp__num", children: d.getDate() }),
                    key2 === todayKey ? /* @__PURE__ */ jsx("span", { className: "dtp__dot", "aria-hidden": "true" }) : null
                  ]
                },
                key2
              );
            }) }, wi)),
            /* @__PURE__ */ jsx(GlidePill, { className: "dtp__hover", rect: glide.rect, active: glide.active })
          ]
        }
      )
    ] }),
    slot || null,
    /* @__PURE__ */ jsxs("div", { className: "dtp__foot", children: [
      timezone ? /* @__PURE__ */ jsx("span", { className: "dtp__tz", children: tzLabel(timezone, selKey) }) : null,
      /* @__PURE__ */ jsx("span", { className: "dtp__footSpacer" }),
      /* @__PURE__ */ jsx(Button, { variant: "primary", size: "sm", onClick: close, children: "Done" })
    ] })
  ] });
}

export { DtpPanel };
//# sourceMappingURL=chunk-T5IOIWOD.js.map
//# sourceMappingURL=chunk-T5IOIWOD.js.map