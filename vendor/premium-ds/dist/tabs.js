'use client';import { useScrollEdges } from './chunk-B2N7XDOQ.js';
import { useGlide, GlidePill } from './chunk-FMDDQ4BK.js';
import { resolveMotionTiming } from './chunk-764AOT7U.js';
import { IconSlot } from './chunk-IWAAXF3R.js';
import { UIMotion } from './chunk-B2HIF5MS.js';
import './chunk-BIWQXSKQ.js';
import './tabs.css';
import { useId, useRef, useLayoutEffect } from 'react';
import { animate } from 'motion';
import { jsx, jsxs } from 'react/jsx-runtime';

var SM = UIMotion;
var TABS_EDGE_PAD = 24;
var TABS_ENTER_X = 20;
function Tabs({ items = [], value, onChange, name, label, className = "", style, htmlProps }) {
  const autoId = useId();
  const base = name || autoId;
  const listRef = useRef(null);
  const inkRef = useRef(null);
  const tabRefs = useRef({});
  const animRef = useRef(null);
  const placedRef = useRef(false);
  const valueRef = useRef(value);
  valueRef.current = value;
  const glide = useGlide(listRef);
  const place = (animated) => {
    const list = listRef.current, ink = inkRef.current;
    const el = valueRef.current != null ? tabRefs.current[valueRef.current] : null;
    if (!list || !ink) return;
    if (animRef.current) animRef.current.stop();
    if (!el) {
      ink.style.opacity = "0";
      placedRef.current = false;
      return;
    }
    const next = { x: el.offsetLeft, w: el.offsetWidth };
    ink.style.opacity = "1";
    if (!animated || !placedRef.current || SM.reduced) {
      ink.style.transform = "translateX(" + next.x + "px)";
      ink.style.width = next.w + "px";
    } else {
      const lr = list.getBoundingClientRect();
      const ir = ink.getBoundingClientRect();
      const cur = { x: ir.left - lr.left + list.scrollLeft, w: ir.width };
      if (Math.abs(cur.x - next.x) > 0.5 || Math.abs(cur.w - next.w) > 0.5) {
        const dir = next.x + next.w / 2 >= cur.x + cur.w / 2 ? 1 : -1;
        const span = dir === 1 ? next.x + next.w - cur.x : cur.x + cur.w - next.x;
        const kf = dir === 1 ? { x: [cur.x, cur.x, next.x], width: [cur.w, span, next.w] } : { x: [cur.x, next.x, next.x], width: [cur.w, span, next.w] };
        animRef.current = animate(ink, kf, {
          duration: SM.dur.slow,
          times: [0, 0.55, 1],
          ease: [SM.ease.standard, SM.ease.entrance]
        });
      }
    }
    placedRef.current = true;
  };
  const syncEdges = useScrollEdges(listRef, (edges, el) => {
    el.dataset.fade = ((edges.left ? "start " : "") + (edges.right ? "end" : "")).trim();
  });
  useLayoutEffect(() => {
    place(true);
    const l = listRef.current, el = value != null ? tabRefs.current[value] : null;
    if (l && el && l.scrollWidth > l.clientWidth) {
      const behavior = SM.reduced ? "auto" : "smooth";
      if (el.offsetLeft < l.scrollLeft + TABS_EDGE_PAD) {
        l.scrollTo({ left: el.offsetLeft - TABS_EDGE_PAD, behavior });
      } else if (el.offsetLeft + el.offsetWidth > l.scrollLeft + l.clientWidth - TABS_EDGE_PAD) {
        l.scrollTo({ left: el.offsetLeft + el.offsetWidth - l.clientWidth + TABS_EDGE_PAD, behavior });
      }
    }
  }, [value]);
  useLayoutEffect(() => {
    const ro = new ResizeObserver(() => {
      place(false);
      syncEdges();
    });
    if (listRef.current) ro.observe(listRef.current);
    Object.values(tabRefs.current).forEach((el) => el && ro.observe(el));
    syncEdges();
    return () => ro.disconnect();
  }, [items.length]);
  const select = (v) => {
    if (v === value || !onChange) return;
    const idx = (x) => items.findIndex((i) => i.value === x);
    onChange(v, idx(v) >= idx(value) ? 1 : -1);
  };
  const onKeyDown = (e) => {
    const enabled = items.filter((i) => !i.disabled);
    if (!enabled.length) return;
    let next = null;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const step = e.key === "ArrowRight" ? 1 : -1;
      const i = enabled.findIndex((it) => it.value === value);
      next = enabled[(i + step + enabled.length) % enabled.length];
    } else if (e.key === "Home") {
      next = enabled[0];
    } else if (e.key === "End") {
      next = enabled[enabled.length - 1];
    }
    if (!next) return;
    e.preventDefault();
    select(next.value);
    const el = tabRefs.current[next.value];
    if (el) el.focus();
  };
  const focusValue = items.some((i) => i.value === value && !i.disabled) ? value : (items.find((i) => !i.disabled) || {}).value;
  return /* @__PURE__ */ jsx("div", { className: ("tabs " + className).trim(), style, ...htmlProps, children: /* @__PURE__ */ jsxs(
    "div",
    {
      className: "tabs__list",
      role: "tablist",
      "aria-label": label,
      ref: listRef,
      onKeyDown,
      onPointerLeave: glide.leave,
      children: [
        /* @__PURE__ */ jsx(GlidePill, { className: "tab__hover", rect: glide.rect, active: glide.active }),
        items.map((it) => {
          const selected = it.value === value;
          return /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              role: "tab",
              id: base + "-tab-" + it.value,
              "aria-selected": selected,
              "aria-controls": name ? name + "-panel-" + it.value : void 0,
              tabIndex: it.value === focusValue ? 0 : -1,
              disabled: it.disabled,
              className: "tab" + (selected ? " is-selected" : ""),
              ref: (el) => {
                tabRefs.current[it.value] = el;
              },
              onClick: () => select(it.value),
              onPointerEnter: it.disabled ? void 0 : (
                /* the pill covers the pad (the visual pill), not the taller hit target */
                (e) => glide.enter(e.currentTarget.firstElementChild)
              ),
              children: /* @__PURE__ */ jsxs("span", { className: "tab__pad", children: [
                it.icon && /* @__PURE__ */ jsx(IconSlot, { size: "sm", children: it.icon }),
                /* @__PURE__ */ jsx("span", { className: "tab__label", children: it.label }),
                it.count != null && /* @__PURE__ */ jsx("span", { className: "tab__count", children: it.count })
              ] })
            },
            it.value
          );
        }),
        /* @__PURE__ */ jsx("span", { className: "tabs__ink", ref: inkRef, "aria-hidden": "true" }, "ink")
      ]
    }
  ) });
}
var TABPANEL_TIMING = {
  open: { duration: "base", ease: "entrance" },
  close: { duration: "base", ease: "entrance" }
};
function TabPanel({ tab, name, dir = 0, className = "", style, children, animation, htmlProps }) {
  const enter = resolveMotionTiming(animation, TABPANEL_TIMING).open;
  const innerRef = useRef(null);
  const enterRef = useRef(null);
  useLayoutEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    enterRef.current?.stop();
    enterRef.current = animate(
      el,
      { translate: [`${dir * TABS_ENTER_X}px 4px`, "0px 0px"] },
      enter
    );
    return () => enterRef.current?.stop();
  }, [tab]);
  return /* @__PURE__ */ jsx(
    "div",
    {
      role: "tabpanel",
      tabIndex: 0,
      id: name ? `${name}-panel-${tab}` : void 0,
      "aria-labelledby": name ? `${name}-tab-${tab}` : void 0,
      className: ("tab-panel " + className).trim(),
      style,
      ...htmlProps,
      children: /* @__PURE__ */ jsx("div", { ref: innerRef, className: "tab-panel__inner", children })
    }
  );
}

export { TabPanel, Tabs };
//# sourceMappingURL=tabs.js.map
//# sourceMappingURL=tabs.js.map