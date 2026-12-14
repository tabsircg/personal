'use client';import { resolveFieldMessage, FieldLabel, FieldMessage } from './chunk-NW3OSHNZ.js';
import './chunk-N2OFUMWR.js';
import './chunk-TNMQDZEY.js';
import './chunk-BIWQXSKQ.js';
import './textarea.css';
import { useRef, useLayoutEffect, useEffect } from 'react';
import { jsxs, jsx } from 'react/jsx-runtime';

var RING_C = (2 * Math.PI * 7).toFixed(2);
function Textarea({
  id,
  label,
  required,
  optional,
  placeholder,
  helper,
  error,
  warning,
  success,
  value = "",
  onChange,
  onKeyDown,
  onSubmit,
  max,
  minRows = 3,
  maxRows = 10,
  warnAt = 20,
  hint,
  size,
  disabled,
  readOnly,
  className = "",
  style,
  htmlProps
}) {
  const taRef = useRef(null);
  const stackRef = useRef(null);
  const mirrorRef = useRef(null);
  const text = value ?? "";
  const count = text.length;
  const over = max ? Math.max(count - max, 0) : 0;
  const remaining = max ? max - count : 0;
  const meterState = over ? "is-over" : max && remaining <= warnAt ? "is-near" : "";
  const { state, msg, msgIcon } = resolveFieldMessage(error, warning, success, helper);
  const resize = () => {
    const el = taRef.current, stack = stackRef.current;
    if (!el || !stack) return;
    const start = stack.offsetHeight;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
    const content = el.offsetHeight;
    const maxPx = parseFloat(getComputedStyle(stack).maxHeight) || Infinity;
    const target = Math.min(content, maxPx);
    if (target === start) {
      stack.style.overflowY = content > maxPx ? "auto" : "clip";
      return;
    }
    stack.style.overflowY = "clip";
    stack.style.height = start + "px";
    void stack.offsetHeight;
    stack.style.height = target + "px";
  };
  useLayoutEffect(resize, [text, size]);
  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return void 0;
    let w = stack.offsetWidth;
    const ro = new ResizeObserver(() => {
      if (stack.offsetWidth !== w) {
        w = stack.offsetWidth;
        resize();
      }
    });
    ro.observe(stack);
    return () => ro.disconnect();
  }, []);
  const handleKeyDown = (e) => {
    if (onSubmit && (e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      onSubmit(text);
    }
    onKeyDown?.(e);
  };
  const cls = ["fld", "fld--txa", size === "lg" && "fld--lg", state, className].filter(Boolean).join(" ");
  const boxCls = ["txa", disabled && "is-disabled", readOnly && "is-readonly"].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs("div", { className: cls, style, children: [
    /* @__PURE__ */ jsx(FieldLabel, { id, label, required, optional }),
    /* @__PURE__ */ jsxs("div", { className: boxCls, style: { "--txa-min-rows": minRows, "--txa-max-rows": maxRows }, children: [
      /* @__PURE__ */ jsxs("div", { className: "txa__stack", ref: stackRef, children: [
        /* @__PURE__ */ jsxs("div", { className: "txa__mirror", ref: mirrorRef, "aria-hidden": "true", children: [
          over ? text.slice(0, max) : text,
          over ? /* @__PURE__ */ jsx("mark", { children: text.slice(max) }) : null,
          "\n"
        ] }),
        /* @__PURE__ */ jsx(
          "textarea",
          {
            id,
            className: "txa__input",
            ref: taRef,
            rows: minRows,
            value: text,
            placeholder,
            disabled,
            readOnly,
            onChange,
            onKeyDown: handleKeyDown,
            onScroll: () => {
              if (mirrorRef.current) mirrorRef.current.scrollTop = taRef.current.scrollTop;
            },
            "aria-invalid": error ? true : void 0,
            ...htmlProps
          }
        )
      ] }),
      (max || hint) && /* @__PURE__ */ jsxs("div", { className: "txa__bar", children: [
        hint && /* @__PURE__ */ jsx("span", { className: "txa__hint", children: hint }),
        max && /* @__PURE__ */ jsxs("span", { className: ["txa__meter", meterState].filter(Boolean).join(" "), children: [
          /* @__PURE__ */ jsx("span", { className: "txa__count", children: over || remaining <= warnAt ? remaining : `${count} / ${max}` }),
          /* @__PURE__ */ jsxs(
            "svg",
            {
              className: "txa__ring",
              viewBox: "0 0 16 16",
              "aria-hidden": "true",
              style: { "--txa-ring-c": RING_C, "--txa-ring-p": Math.min(count / max, 1) },
              children: [
                /* @__PURE__ */ jsx("circle", { className: "txa__ring-trk", cx: "8", cy: "8", r: "7" }),
                /* @__PURE__ */ jsx("circle", { className: "txa__ring-prg", cx: "8", cy: "8", r: "7" })
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(FieldMessage, { message: msg, icon: msgIcon })
  ] });
}

export { Textarea };
//# sourceMappingURL=textarea.js.map
//# sourceMappingURL=textarea.js.map