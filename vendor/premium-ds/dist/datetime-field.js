'use client';import { DtpPanel } from './chunk-T5IOIWOD.js';
import { displayDay, pad } from './chunk-WLPDZKS7.js';
import { TimeSegments, disp12 } from './chunk-WR4K7QFJ.js';
import { FieldShell, FieldTrigger } from './chunk-VVRVC5MQ.js';
import { Popover } from './chunk-NBXQRNKV.js';
import './chunk-CBRKEM7P.js';
import './chunk-O3ZRVU5H.js';
import './chunk-DQZGGZYS.js';
import './chunk-DNLQEQRT.js';
import './chunk-FMDDQ4BK.js';
import './chunk-764AOT7U.js';
import './chunk-B2HIF5MS.js';
import './chunk-EAT7SVOQ.js';
import './chunk-NW3OSHNZ.js';
import './chunk-N2OFUMWR.js';
import './chunk-TNMQDZEY.js';
import './chunk-BIWQXSKQ.js';
import { useControllable } from './chunk-6XDVQDAA.js';
import './date-picker.css';
import { useState, useEffect } from 'react';
import { jsx, jsxs } from 'react/jsx-runtime';

function displayTime(t, format) {
  if (format !== "12h") return t;
  const p = t.split(":").map(Number);
  const mer = p[0] >= 12 ? "PM" : "AM";
  return disp12(p[0]) + ":" + pad(p[1]) + " " + mer;
}
function dttfSplit(v) {
  if (!v) return { date: null, time: null };
  const i = v.indexOf("T");
  return i < 0 ? { date: v, time: null } : { date: v.slice(0, i), time: v.slice(i + 1) };
}
function DateTimeField({
  value,
  defaultValue = null,
  onChange,
  label,
  placeholder = "Pick date & time",
  timezone,
  min,
  max,
  format = "24h",
  minuteStep = 5,
  required = false,
  invalid = false,
  message,
  disabled = false,
  className = "",
  htmlProps,
  animation
}) {
  const [val, setVal] = useControllable(
    value,
    defaultValue,
    onChange
  );
  const parts = dttfSplit(val);
  const [pendDate, setPendDate] = useState(null);
  const [pendTime, setPendTime] = useState(null);
  useEffect(() => {
    setPendDate(null);
    setPendTime(null);
  }, [val]);
  const date = pendDate != null ? pendDate : parts.date;
  const time = pendTime != null ? pendTime : parts.time;
  const minL = dttfSplit(min);
  const maxL = dttfSplit(max);
  const minTime = date && date === minL.date ? minL.time : null;
  const maxTime = date && date === maxL.date ? maxL.time : null;
  function commitIf(d, t) {
    if (!d || !t) return;
    let tt = t;
    if (minL.time && d === minL.date && tt < minL.time) tt = minL.time;
    if (maxL.time && d === maxL.date && tt > maxL.time) tt = maxL.time;
    if (tt !== t) setPendTime(tt);
    const next = d + "T" + tt;
    if (next !== val) setVal(next);
  }
  function handleDate(d) {
    setPendDate(d);
    commitIf(d, time);
  }
  function handleTime(t) {
    setPendTime(t);
    commitIf(date, t);
  }
  const display = date ? displayDay(date) + ", " + (time ? displayTime(time, format) : "--:--") : null;
  const trigger = /* @__PURE__ */ jsx(FieldTrigger, { display, placeholder, disabled });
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
      children: /* @__PURE__ */ jsx(Popover, { trigger, side: "bottom", align: "start", animation, children: (api) => /* @__PURE__ */ jsx(
        DtpPanel,
        {
          val: date,
          commit: handleDate,
          close: api.close,
          min: minL.date,
          max: maxL.date,
          timezone,
          label,
          slot: /* @__PURE__ */ jsxs("div", { className: "dtp__time", children: [
            /* @__PURE__ */ jsx("span", { className: "dtp__timeLabel", children: "Time" }),
            /* @__PURE__ */ jsxs("span", { className: "dtp__timeHint", "aria-hidden": "true", children: [
              /* @__PURE__ */ jsx("kbd", { children: "\u2191" }),
              /* @__PURE__ */ jsx("kbd", { children: "\u2193" })
            ] }),
            /* @__PURE__ */ jsx(
              TimeSegments,
              {
                value: time,
                onCommit: handleTime,
                format,
                minuteStep,
                min: minTime,
                max: maxTime,
                ariaLabel: "Time"
              }
            )
          ] })
        }
      ) })
    }
  );
}

export { DateTimeField };
//# sourceMappingURL=datetime-field.js.map
//# sourceMappingURL=datetime-field.js.map