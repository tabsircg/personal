'use client';import { useRef, useEffect } from 'react';

// src/components/composites/date-picker/date-utils.ts
var MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
var DOW = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
var pad = (n) => String(n).padStart(2, "0");
var key = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
function parse(k) {
  const p = k.split("-").map(Number);
  return new Date(p[0], p[1] - 1, p[2]);
}
var today = () => key(/* @__PURE__ */ new Date());
var add = (k, days) => {
  const d = parse(k);
  d.setDate(d.getDate() + days);
  return key(d);
};
var col = (d) => (d.getDay() + 6) % 7;
var within = (k, min, max) => (!min || k >= min) && (!max || k <= max);
function displayDay(k) {
  if (!k) return null;
  const d = parse(k);
  const year = d.getFullYear() === (/* @__PURE__ */ new Date()).getFullYear() ? "" : ", " + d.getFullYear();
  return MONTHS[d.getMonth()].slice(0, 3) + " " + pad(d.getDate()) + year;
}
function grid(y, m) {
  const lead = (new Date(y, m, 1).getDay() + 6) % 7;
  const days = [];
  for (let i = 0; i < 42; i++) days.push(new Date(y, m, 1 - lead + i));
  return days;
}
function tzLabel(tz, dateKey) {
  try {
    const at = dateKey ? parse(dateKey) : /* @__PURE__ */ new Date();
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "shortOffset" }).formatToParts(at);
    const name = parts.find((p) => p.type === "timeZoneName");
    return tz.replace(/_/g, " ") + (name ? " - " + name.value : "");
  } catch (_e) {
    return tz;
  }
}
function useDayFocus(daysRef, focusKey, viewDep, seedSelector) {
  const pending = useRef(false);
  useEffect(() => {
    const el = daysRef.current;
    if (!el) return;
    const btn = seedSelector && el.querySelector(seedSelector) || el.querySelector('[data-key="' + focusKey + '"]:not(:disabled)') || el.querySelector(".dtp__day:not(:disabled)");
    if (btn) btn.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    if (!pending.current || !daysRef.current) return;
    pending.current = false;
    const btn = daysRef.current.querySelector('[data-key="' + focusKey + '"]');
    if (btn) btn.focus({ preventScroll: true });
  }, [focusKey, viewDep]);
  return () => {
    pending.current = true;
  };
}

export { DOW, MONTHS, add, col, displayDay, grid, key, pad, parse, today, tzLabel, useDayFocus, within };
//# sourceMappingURL=chunk-WLPDZKS7.js.map
//# sourceMappingURL=chunk-WLPDZKS7.js.map