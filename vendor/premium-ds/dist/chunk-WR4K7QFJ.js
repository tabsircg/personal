'use client';import './date-picker.css';
import { useState, useRef, useEffect } from 'react';
import { jsxs, jsx } from 'react/jsx-runtime';

// src/components/composites/date-picker/time-core.tsx
var tsgPad = (n) => String(n).padStart(2, "0");
var disp12 = (h24) => (h24 + 11) % 12 + 1;
var tsgToH24 = (d12, mer) => d12 % 12 + (mer === "PM" ? 12 : 0);
function tsgFeed(pend, d, hi) {
  if (pend != null) {
    const n = pend * 10 + d;
    if (n <= hi) return { val: n, done: true };
  }
  return { val: d, done: d * 10 > hi };
}
function TimeSegments({
  value = null,
  onCommit,
  format = "24h",
  minuteStep = 5,
  min = null,
  max = null,
  disabled = false,
  ariaLabel = "Time",
  className = ""
}) {
  const is12 = format === "12h";
  const seed = value ? value.split(":").map(Number) : [null, null];
  const [h, setHState] = useState(seed[0]);
  const [m, setMState] = useState(seed[1]);
  const [mer, setMer] = useState(seed[0] != null && seed[0] >= 12 ? "PM" : "AM");
  const [pend, setPendState] = useState(null);
  const hLive = useRef(seed[0]);
  const mLive = useRef(seed[1]);
  const pendLive = useRef(null);
  const setH = (v) => {
    hLive.current = v;
    setHState(v);
  };
  const setM = (v) => {
    mLive.current = v;
    setMState(v);
  };
  const setPend = (v) => {
    pendLive.current = v;
    setPendState(v);
  };
  const hRef = useRef(null);
  const mRef = useRef(null);
  const merRef = useRef(null);
  const lastRef = useRef(value || null);
  useEffect(() => {
    if ((value || null) === lastRef.current) return;
    lastRef.current = value || null;
    const p = value ? value.split(":").map(Number) : [null, null];
    setH(p[0]);
    setM(p[1]);
    if (p[0] != null) setMer(p[0] >= 12 ? "PM" : "AM");
    setPend(null);
  }, [value]);
  function tryCommit(nh, nm) {
    if (nh == null || nm == null) return;
    let t = tsgPad(nh) + ":" + tsgPad(nm);
    if (min && t < min) t = min;
    if (max && t > max) t = max;
    const p = t.split(":").map(Number);
    if (p[0] !== nh) {
      setH(p[0]);
      setMer(p[0] >= 12 ? "PM" : "AM");
      setPend(null);
    }
    if (p[1] !== nm) setM(p[1]);
    if (t === lastRef.current) return;
    lastRef.current = t;
    if (onCommit) onCommit(t);
  }
  const focusSeg = (r) => {
    if (r.current) r.current.focus();
  };
  function onHKey(e) {
    const k = e.key;
    if (/^[0-9]$/.test(k)) {
      const pd = pend && pend.seg === "h" ? pend.d : null;
      const r = tsgFeed(pd, +k, is12 ? 12 : 23);
      const nh = is12 ? tsgToH24(r.val === 0 ? 12 : r.val, mer) : r.val;
      setH(nh);
      if (!is12) setMer(nh >= 12 ? "PM" : "AM");
      setPend(r.done ? null : { seg: "h", d: r.val });
      if (r.done) {
        focusSeg(mRef);
        tryCommit(nh, mLive.current);
      }
    } else if (k === "ArrowUp" || k === "ArrowDown") {
      const dir = k === "ArrowUp" ? 1 : -1;
      const nh = h == null ? (/* @__PURE__ */ new Date()).getHours() : (h + dir + 24) % 24;
      setH(nh);
      setMer(nh >= 12 ? "PM" : "AM");
      setPend(null);
      tryCommit(nh, mLive.current);
    } else if (k === "Backspace" || k === "Delete") {
      setH(null);
      setPend(null);
    } else if (k === "ArrowRight" || k === ":" || k === ";") {
      focusSeg(mRef);
    } else if (k === "Tab") {
      return;
    } else if (k.length === 1 && !e.metaKey && !e.ctrlKey) ; else return;
    e.preventDefault();
  }
  function onMKey(e) {
    const k = e.key;
    if (/^[0-9]$/.test(k)) {
      const pd = pend && pend.seg === "m" ? pend.d : null;
      const r = tsgFeed(pd, +k, 59);
      setM(r.val);
      setPend(r.done ? null : { seg: "m", d: r.val });
      if (r.done) {
        if (is12) focusSeg(merRef);
        tryCommit(hLive.current, r.val);
      }
    } else if (k === "ArrowUp" || k === "ArrowDown") {
      const dir = k === "ArrowUp" ? 1 : -1;
      let nm;
      if (m == null) {
        nm = Math.round((/* @__PURE__ */ new Date()).getMinutes() / minuteStep) * minuteStep % 60;
      } else {
        const next = dir > 0 ? (Math.floor(m / minuteStep) + 1) * minuteStep : (Math.ceil(m / minuteStep) - 1) * minuteStep;
        nm = (next % 60 + 60) % 60;
      }
      setM(nm);
      setPend(null);
      tryCommit(hLive.current, nm);
    } else if (k === "Backspace" || k === "Delete") {
      if (m == null && !(pend && pend.seg === "m")) {
        focusSeg(hRef);
      } else {
        setM(null);
        setPend(null);
      }
    } else if (k === "ArrowLeft") {
      focusSeg(hRef);
    } else if (k === "ArrowRight" && is12) {
      focusSeg(merRef);
    } else if (k === "Tab") {
      return;
    } else if (k.length === 1 && !e.metaKey && !e.ctrlKey) ; else return;
    e.preventDefault();
  }
  function setMeridiem(next) {
    setMer(next);
    if (h != null) {
      const nh = tsgToH24(disp12(h), next);
      setH(nh);
      tryCommit(nh, mLive.current);
    }
  }
  function onMerKey(e) {
    const k = e.key;
    if (k === "a" || k === "A") setMeridiem("AM");
    else if (k === "p" || k === "P") setMeridiem("PM");
    else if (k === "ArrowUp" || k === "ArrowDown") setMeridiem(mer === "AM" ? "PM" : "AM");
    else if (k === "ArrowLeft") focusSeg(mRef);
    else if (k === "Tab") {
      return;
    } else if (k.length === 1 && !e.metaKey && !e.ctrlKey) ; else return;
    e.preventDefault();
  }
  function onPaste(e) {
    if (disabled) return;
    const txt = (e.clipboardData.getData("text") || "").trim();
    const mt = txt.match(/^(\d{1,2})[:h.\s]?(\d{2})?\s*([ap])\.?m?\.?$/i) || txt.match(/^(\d{1,2})[:h.\s]?(\d{2})?$/);
    if (!mt) return;
    e.preventDefault();
    let hh = +mt[1];
    const mm = mt[2] != null ? +mt[2] : 0;
    if (mt[3]) hh = tsgToH24(hh, /^p/i.test(mt[3]) ? "PM" : "AM");
    if (hh > 23 || mm > 59) return;
    setH(hh);
    setM(mm);
    setMer(hh >= 12 ? "PM" : "AM");
    setPend(null);
    tryCommit(hh, mm);
  }
  const onSegBlur = (seg) => () => {
    if (pendLive.current && pendLive.current.seg === seg) {
      setPend(null);
      tryCommit(hLive.current, mLive.current);
    }
  };
  const hText = pend && pend.seg === "h" ? tsgPad(pend.d) : h == null ? "--" : tsgPad(is12 ? disp12(h) : h);
  const mText = pend && pend.seg === "m" ? tsgPad(pend.d) : m == null ? "--" : tsgPad(m);
  const segCls = (empty) => "tsg__seg" + (empty ? " is-empty" : "");
  const tab = disabled ? -1 : 0;
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: ("tsg" + (disabled ? " is-disabled" : "") + " " + className).trim(),
      role: "group",
      "aria-label": ariaLabel,
      "aria-disabled": disabled || void 0,
      onPaste,
      children: [
        /* @__PURE__ */ jsx(
          "span",
          {
            ref: hRef,
            className: segCls(h == null && !(pend && pend.seg === "h")),
            role: "spinbutton",
            tabIndex: tab,
            "aria-label": "Hours",
            "aria-valuemin": is12 ? 1 : 0,
            "aria-valuemax": is12 ? 12 : 23,
            "aria-valuenow": h == null ? void 0 : is12 ? disp12(h) : h,
            "aria-valuetext": h == null ? "Empty" : hText,
            onKeyDown: disabled ? void 0 : onHKey,
            onBlur: onSegBlur("h"),
            children: hText
          }
        ),
        /* @__PURE__ */ jsx("span", { className: "tsg__sep", "aria-hidden": "true", children: ":" }),
        /* @__PURE__ */ jsx(
          "span",
          {
            ref: mRef,
            className: segCls(m == null && !(pend && pend.seg === "m")),
            role: "spinbutton",
            tabIndex: tab,
            "aria-label": "Minutes",
            "aria-valuemin": 0,
            "aria-valuemax": 59,
            "aria-valuenow": m == null ? void 0 : m,
            "aria-valuetext": m == null ? "Empty" : mText,
            onKeyDown: disabled ? void 0 : onMKey,
            onBlur: onSegBlur("m"),
            children: mText
          }
        ),
        is12 ? /* @__PURE__ */ jsx(
          "span",
          {
            ref: merRef,
            className: "tsg__seg tsg__seg--mer",
            role: "spinbutton",
            tabIndex: tab,
            "aria-label": "AM or PM",
            "aria-valuetext": mer,
            onKeyDown: disabled ? void 0 : onMerKey,
            children: mer
          }
        ) : null
      ]
    }
  );
}

export { TimeSegments, disp12 };
//# sourceMappingURL=chunk-WR4K7QFJ.js.map
//# sourceMappingURL=chunk-WR4K7QFJ.js.map