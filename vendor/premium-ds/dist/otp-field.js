'use client';import './input.css';
import { useRef } from 'react';
import { jsx } from 'react/jsx-runtime';

function OtpField({
  length = 6,
  value = "",
  onChange,
  group,
  error,
  disabled,
  size,
  className = "",
  style,
  htmlProps
}) {
  const refs = useRef([]);
  const chars = String(value).slice(0, length).padEnd(length).split("");
  const emit = (s) => onChange && onChange(s.replace(/ +$/, "").slice(0, length));
  const setAt = (i, ch) => {
    const a = chars.slice();
    a[i] = ch || " ";
    emit(a.join(""));
  };
  const caretEnd = (el) => {
    if (!el) return;
    const n = el.value.length;
    try {
      el.setSelectionRange(n, n);
    } catch {
    }
  };
  const go = (j) => {
    const el = refs.current[j];
    if (el) {
      el.focus();
      caretEnd(el);
    }
  };
  const cls = ["otp", size === "sm" ? "otp--sm" : "", error ? "is-error" : "", className].filter(Boolean).join(" ");
  const cells = [];
  for (let i = 0; i < length; i++) {
    if (group && i > 0 && i % group === 0) cells.push(/* @__PURE__ */ jsx("span", { className: "otp__sep" }, `sep${i}`));
    cells.push(
      /* @__PURE__ */ jsx(
        "input",
        {
          ref: (el) => {
            refs.current[i] = el;
          },
          className: "otp__slot",
          inputMode: "numeric",
          autoComplete: "one-time-code",
          disabled,
          value: chars[i].trim(),
          "data-filled": chars[i].trim() ? "true" : "false",
          onFocus: (e) => caretEnd(e.target),
          onMouseDown: (e) => {
            e.preventDefault();
            go(i);
          },
          onChange: (e) => {
            const ch = e.target.value.replace(/[^\d]/g, "").slice(-1);
            setAt(i, ch);
            if (ch && i < length - 1) go(i + 1);
          },
          onKeyDown: (e) => {
            if (e.key === "Backspace" && !chars[i].trim() && i > 0) {
              e.preventDefault();
              setAt(i - 1, "");
              go(i - 1);
            } else if (e.key === "ArrowLeft" && i > 0) {
              e.preventDefault();
              go(i - 1);
            } else if (e.key === "ArrowRight" && i < length - 1) {
              e.preventDefault();
              go(i + 1);
            }
          },
          onPaste: (e) => {
            e.preventDefault();
            const d = (e.clipboardData.getData("text") || "").replace(/[^\d]/g, "");
            emit(chars.slice(0, i).join("") + d);
            refs.current[Math.min(i + d.length, length - 1)]?.focus();
          }
        },
        i
      )
    );
  }
  return /* @__PURE__ */ jsx("div", { className: cls, style, ...htmlProps, children: cells });
}

export { OtpField };
//# sourceMappingURL=otp-field.js.map
//# sourceMappingURL=otp-field.js.map