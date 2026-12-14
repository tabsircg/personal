'use client';import { Sheet } from './chunk-N6FBCKZV.js';
import { parse, today, useDayFocus, tzLabel, MONTHS, pad, key, add, grid, DOW, col, within } from './chunk-WLPDZKS7.js';
import { FieldShell, FieldTrigger } from './chunk-VVRVC5MQ.js';
import './chunk-HI3PZEPV.js';
import { Popover } from './chunk-NBXQRNKV.js';
import './chunk-CBRKEM7P.js';
import './chunk-O3ZRVU5H.js';
import './chunk-DQZGGZYS.js';
import './chunk-DNLQEQRT.js';
import { useGlide, useLayoutSelfHeal, GlidePill } from './chunk-FMDDQ4BK.js';
import './chunk-764AOT7U.js';
import { UIMotion } from './chunk-B2HIF5MS.js';
import { Button } from './chunk-EAT7SVOQ.js';
import './chunk-NW3OSHNZ.js';
import './chunk-N2OFUMWR.js';
import { Icon } from './chunk-TNMQDZEY.js';
import './chunk-BIWQXSKQ.js';
import { useControllable } from './chunk-6XDVQDAA.js';
import './date-picker.css';
import { useState, useEffect, useRef, Fragment } from 'react';
import { motion } from 'motion/react';
import { jsx, jsxs } from 'react/jsx-runtime';

function drpDisplay(key2, withYear) {
  const d = parse(key2);
  const mon = MONTHS[d.getMonth()].slice(0, 3);
  return mon + " " + pad(d.getDate()) + (withYear ? ", " + d.getFullYear() : "");
}
function drpRangeText(start, end) {
  const sameYear = parse(start).getFullYear() === parse(end).getFullYear();
  const curYear = (/* @__PURE__ */ new Date()).getFullYear();
  const startYr = !sameYear || parse(start).getFullYear() !== curYear;
  const endYr = parse(end).getFullYear() !== curYear;
  return drpDisplay(start, startYr) + " - " + drpDisplay(end, endYr);
}
var drpDays = (start, end) => Math.round((+parse(end) - +parse(start)) / 864e5) + 1;
function drpPresets() {
  const t = today();
  const now = /* @__PURE__ */ new Date();
  const firstThis = key(new Date(now.getFullYear(), now.getMonth(), 1));
  const firstPrev = key(new Date(now.getFullYear(), now.getMonth() - 1, 1));
  const lastPrev = key(new Date(now.getFullYear(), now.getMonth(), 0));
  const jan1 = key(new Date(now.getFullYear(), 0, 1));
  return [
    { id: "today", label: "Today", start: t, end: t },
    { id: "yest", label: "Yesterday", start: add(t, -1), end: add(t, -1) },
    { id: "7d", label: "Last 7 days", start: add(t, -6), end: t },
    { id: "30d", label: "Last 30 days", start: add(t, -29), end: t },
    { id: "mtd", label: "This month", start: firstThis, end: t },
    { id: "lastm", label: "Last month", start: firstPrev, end: lastPrev },
    { id: "90d", label: "Last 90 days", start: add(t, -89), end: t },
    { id: "ytd", label: "Year to date", start: jan1, end: t }
  ];
}
function DrpPanel({ value, commit, close, min, max, timezone, label, months, layout }) {
  const seedKey = value && value.start || today();
  const seed = parse(seedKey);
  const [view, setView] = useState({ y: seed.getFullYear(), m: seed.getMonth() });
  const [anchor, setAnchor] = useState(null);
  const [hoverKey, setHoverKey] = useState(null);
  const [focusKey, setFocusKey] = useState(seedKey);
  const daysRef = useRef(null);
  const presetsRef = useRef(null);
  const armFocus = useDayFocus(daysRef, focusKey);
  const gridGlide = useGlide(daysRef);
  const presetGlide = useGlide(presetsRef);
  const healLo = useLayoutSelfHeal();
  const healHi = useLayoutSelfHeal();
  const inBounds = (key2) => within(key2, min, max);
  let lo = null, hi = null, provisional = false;
  if (anchor) {
    const other = hoverKey || anchor;
    lo = anchor < other ? anchor : other;
    hi = anchor < other ? other : anchor;
    provisional = true;
  } else if (value && value.start && value.end) {
    lo = value.start;
    hi = value.end;
  }
  function pickDay(key2) {
    if (!inBounds(key2)) return;
    if (!anchor) {
      setAnchor(key2);
      setHoverKey(key2);
    } else {
      const start = anchor < key2 ? anchor : key2;
      const end = anchor < key2 ? key2 : anchor;
      setAnchor(null);
      setHoverKey(null);
      commit({ start, end });
    }
  }
  function applyPreset(p) {
    setAnchor(null);
    setHoverKey(null);
    const d = parse(p.start);
    setView({ y: d.getFullYear(), m: d.getMonth() });
    setFocusKey(p.start);
    commit({ start: p.start, end: p.end });
  }
  function nav(dir) {
    setView((v) => {
      const d = new Date(v.y, v.m + dir, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });
  }
  const viewIdx = view.y * 12 + view.m;
  const prevViewIdxRef = useRef(viewIdx);
  const navDir = prevViewIdxRef.current === viewIdx ? 0 : viewIdx > prevViewIdxRef.current ? 1 : -1;
  useEffect(() => {
    prevViewIdxRef.current = viewIdx;
  }, [viewIdx]);
  function moveFocus(deltaDays) {
    const key2 = add(focusKey, deltaDays);
    const d = parse(key2);
    armFocus();
    setFocusKey(key2);
    if (anchor) setHoverKey(key2);
    const first = view.y * 12 + view.m;
    const idx = d.getFullYear() * 12 + d.getMonth();
    const last = first + (months - 1);
    if (idx < first) setView({ y: d.getFullYear(), m: d.getMonth() });
    else if (idx > last) {
      const back = new Date(d.getFullYear(), d.getMonth() - (months - 1), 1);
      setView({ y: back.getFullYear(), m: back.getMonth() });
    }
  }
  function onGridKeyDown(e) {
    const k = e.key;
    if (k === "ArrowLeft") moveFocus(-1);
    else if (k === "ArrowRight") moveFocus(1);
    else if (k === "ArrowUp") moveFocus(-7);
    else if (k === "ArrowDown") moveFocus(7);
    else if (k === "PageUp") {
      nav(-1);
      return;
    } else if (k === "PageDown") {
      nav(1);
      return;
    } else if (k === "Enter" || k === " ") pickDay(focusKey);
    else if (k === "Escape" && anchor) {
      setAnchor(null);
      setHoverKey(null);
    } else return;
    e.preventDefault();
  }
  const todayKey = today();
  function renderDay(d, viewMonth) {
    const key2 = key(d);
    const out = d.getMonth() !== viewMonth;
    const disabled = !inBounds(key2);
    const dayCol = col(d);
    const isLo = lo && key2 === lo;
    const isHi = hi && key2 === hi;
    const single = lo && hi && lo === hi;
    const inRange = lo && hi && key2 >= lo && key2 <= hi;
    const loGhost = provisional && isLo && lo !== anchor;
    const hiGhost = provisional && isHi && !single && hi !== anchor;
    const band = inRange && !single;
    const extL = band && !isLo && dayCol !== 0;
    const extR = band && !isHi && dayCol !== 6;
    const capHere = months === 1 || !out;
    const loCap = isLo && capHere;
    const hiCap = isHi && !single && capHere;
    const cls = ["dtp__day"];
    if (out) cls.push("is-out");
    if (inRange) cls.push("is-in-range");
    if ((loGhost || hiGhost) && capHere) cls.push("is-cap-ghost");
    else if (loCap || hiCap) cls.push("is-cap");
    const bandCls = ["drp__band"];
    if (extL) bandCls.push("drp__band--extL");
    if (extR) bandCls.push("drp__band--extR");
    if (!extL) bandCls.push("drp__band--roundL");
    if (!extR) bandCls.push("drp__band--roundR");
    return /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        role: "gridcell",
        "data-key": key2,
        className: cls.join(" "),
        disabled,
        tabIndex: key2 === focusKey ? 0 : -1,
        "aria-label": MONTHS[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear(),
        "aria-selected": isLo || isHi || void 0,
        onClick: () => pickDay(key2),
        onPointerEnter: (e) => {
          setHoverKey(key2);
          if (!anchor && !disabled) gridGlide.enter(e.currentTarget);
          else gridGlide.leave();
        },
        children: [
          band ? /* @__PURE__ */ jsx("span", { className: bandCls.join(" "), "aria-hidden": "true" }) : null,
          loCap ? /* @__PURE__ */ jsx(
            motion.span,
            {
              className: "drp__cap" + (loGhost ? " drp__cap--ghost" : ""),
              layoutId: "drp-cap-lo",
              transition: UIMotion.t.settle,
              "aria-hidden": "true",
              ref: healLo.ref,
              onLayoutAnimationComplete: healLo.onLayoutAnimationComplete
            }
          ) : null,
          hiCap ? /* @__PURE__ */ jsx(
            motion.span,
            {
              className: "drp__cap" + (hiGhost ? " drp__cap--ghost" : ""),
              layoutId: "drp-cap-hi",
              transition: UIMotion.t.settle,
              "aria-hidden": "true",
              ref: healHi.ref,
              onLayoutAnimationComplete: healHi.onLayoutAnimationComplete
            }
          ) : null,
          /* @__PURE__ */ jsx("span", { className: "dtp__num", children: d.getDate() }),
          key2 === todayKey ? /* @__PURE__ */ jsx("span", { className: "dtp__dot", "aria-hidden": "true" }) : null
        ]
      },
      key2
    );
  }
  function renderMonth(offset, withPrev, withNext) {
    const base = new Date(view.y, view.m + offset, 1);
    const y = base.getFullYear(), m = base.getMonth();
    const cells = grid(y, m);
    const prevEnd = key(new Date(y, m, 0));
    const nextStart = key(new Date(y, m + 1, 1));
    return /* @__PURE__ */ jsxs("div", { className: "dtp__cal", children: [
      /* @__PURE__ */ jsxs("div", { className: "drp__mhead" + (withNext && !withPrev ? " drp__mhead--right" : ""), children: [
        withPrev ? /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "dtp__nav",
            "aria-label": "Previous month",
            disabled: min && prevEnd < min,
            onClick: () => nav(-1),
            children: /* @__PURE__ */ jsx(Icon, { name: "caret-left", size: "sm" })
          }
        ) : null,
        /* @__PURE__ */ jsxs("span", { className: "dtp__month", children: [
          MONTHS[m],
          " ",
          /* @__PURE__ */ jsx("span", { className: "dtp__year", children: y })
        ] }),
        withNext ? /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "dtp__nav",
            "aria-label": "Next month",
            disabled: max && nextStart > max,
            onClick: () => nav(1),
            children: /* @__PURE__ */ jsx(Icon, { name: "caret-right", size: "sm" })
          }
        ) : null
      ] }),
      /* @__PURE__ */ jsx("div", { className: "dtp__dow", "aria-hidden": "true", children: DOW.map((d) => /* @__PURE__ */ jsx("span", { children: d }, d)) }),
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "dtp__days",
          role: "grid",
          "aria-label": MONTHS[m] + " " + y,
          "data-enter": navDir || void 0,
          children: cells.map((d) => renderDay(d, m))
        },
        "days-" + viewIdx + "-" + offset
      )
    ] }, offset);
  }
  const presets = drpPresets();
  function presetActive(p) {
    return value && value.start === p.start && value.end === p.end;
  }
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: "drp" + (layout === "sheet" ? " drp--sheet" : ""),
      role: "dialog",
      "aria-label": label || "Pick a date range",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "drp__body", children: [
          /* @__PURE__ */ jsxs(
            "div",
            {
              className: "drp__presets",
              role: "group",
              "aria-label": "Quick ranges",
              ref: presetsRef,
              onPointerLeave: presetGlide.leave,
              children: [
                presets.map((p) => /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    className: "drp__preset" + (presetActive(p) ? " is-active" : ""),
                    onPointerEnter: (e) => presetGlide.enter(e.currentTarget),
                    onClick: () => applyPreset(p),
                    children: p.label
                  },
                  p.id
                )),
                /* @__PURE__ */ jsx(GlidePill, { className: "drp__presetGlide", rect: presetGlide.rect, active: presetGlide.active })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "div",
            {
              className: "drp__months",
              ref: daysRef,
              onKeyDown: onGridKeyDown,
              onPointerLeave: () => {
                if (anchor) setHoverKey(anchor);
                gridGlide.leave();
              },
              children: [
                months === 2 ? [renderMonth(0, true, false), renderMonth(1, false, true)] : renderMonth(0, true, true),
                /* @__PURE__ */ jsx(GlidePill, { className: "dtp__hover", rect: gridGlide.rect, active: gridGlide.active })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "drp__foot", children: [
          /* @__PURE__ */ jsx("span", { className: "drp__readout" + (lo && hi ? "" : " is-empty"), children: lo && hi ? /* @__PURE__ */ jsxs(Fragment, { children: [
            drpRangeText(lo, hi),
            " ",
            /* @__PURE__ */ jsxs("span", { className: "drp__count", children: [
              "- ",
              drpDays(lo, hi),
              " ",
              drpDays(lo, hi) === 1 ? "day" : "days"
            ] })
          ] }) : anchor ? "Pick the end date" : "Pick a start date" }),
          timezone ? /* @__PURE__ */ jsx("span", { className: "drp__tz", children: tzLabel(timezone) }) : null,
          /* @__PURE__ */ jsx("span", { className: "drp__footSpacer" }),
          /* @__PURE__ */ jsx(Button, { variant: "primary", size: "sm", onClick: close, children: "Done" })
        ] })
      ]
    }
  );
}
function useNarrowViewport(query) {
  const q = "(max-width: 640px)";
  const [narrow, setNarrow] = useState(() => typeof matchMedia === "function" ? matchMedia(q).matches : false);
  useEffect(() => {
    const mq = matchMedia(q);
    const fn = (e) => setNarrow(e.matches);
    mq.addEventListener("change", fn);
    setNarrow(mq.matches);
    return () => mq.removeEventListener("change", fn);
  }, [q]);
  return narrow;
}
function DateRangeField({
  value,
  defaultValue = null,
  onChange,
  label,
  placeholder = "Pick a date range",
  timezone,
  min,
  max,
  required = false,
  invalid = false,
  message,
  disabled = false,
  className = "",
  htmlProps,
  animation
}) {
  const [val, commit] = useControllable(value, defaultValue, onChange);
  const narrow = useNarrowViewport();
  const [pickerOpen, setPickerOpen] = useState(false);
  const display = val && val.start && val.end ? drpRangeText(val.start, val.end) : null;
  const trigger = /* @__PURE__ */ jsx(FieldTrigger, { display, placeholder, disabled });
  const panel = (api) => /* @__PURE__ */ jsx(
    DrpPanel,
    {
      value: val,
      commit,
      close: api.close,
      min,
      max,
      timezone,
      label,
      months: narrow ? 1 : 2,
      layout: narrow ? "sheet" : "popover"
    }
  );
  return /* @__PURE__ */ jsx(
    FieldShell,
    {
      variant: "dtf",
      label,
      required,
      invalid,
      message,
      icon: "calendar",
      className,
      htmlProps,
      children: narrow ? /* @__PURE__ */ jsx(Sheet, { trigger, side: "bottom", open: pickerOpen, onOpenChange: setPickerOpen, children: panel }) : /* @__PURE__ */ jsx(
        Popover,
        {
          trigger,
          side: "bottom",
          align: "start",
          open: pickerOpen,
          onOpenChange: setPickerOpen,
          animation,
          children: panel
        }
      )
    }
  );
}

export { DateRangeField };
//# sourceMappingURL=date-range-field.js.map
//# sourceMappingURL=date-range-field.js.map