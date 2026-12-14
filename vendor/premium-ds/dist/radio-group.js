'use client';import { useGlide, useLayoutSelfHeal, GlidePill } from './chunk-FMDDQ4BK.js';
import { IconSlot } from './chunk-IWAAXF3R.js';
import { UIMotion } from './chunk-B2HIF5MS.js';
import { Collapse } from './chunk-N2OFUMWR.js';
import { Icon } from './chunk-TNMQDZEY.js';
import './chunk-BIWQXSKQ.js';
import './radio-group.css';
import { useId, useState, useRef } from 'react';
import { LayoutGroup, motion } from 'motion/react';
import { jsxs, jsx } from 'react/jsx-runtime';

var SM = UIMotion;
function RadioGroup({
  name,
  value,
  onChange,
  label,
  helper,
  error,
  required,
  optional,
  variant = "rows",
  orientation = "vertical",
  size = "md",
  disabled,
  options = [],
  className = "",
  style,
  htmlProps
}) {
  const groupId = useId();
  const [hovered, setHovered] = useState(null);
  const optionsRef = useRef(null);
  const glide = useGlide(optionsRef);
  const healMarker = useLayoutSelfHeal();
  const healFill = useLayoutSelfHeal();
  const healHover = useLayoutSelfHeal();
  const cls = [
    "rg",
    variant === "cards" ? "rg--cards" : "",
    orientation === "horizontal" ? "rg--horizontal" : "",
    size === "sm" ? "rg--sm" : "",
    error ? "is-error" : "",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs("fieldset", { className: cls, style, "aria-invalid": error ? true : void 0, ...htmlProps, children: [
    label && /* @__PURE__ */ jsxs("div", { className: "rg__head", children: [
      /* @__PURE__ */ jsxs("legend", { className: "rg__label", children: [
        label,
        required && /* @__PURE__ */ jsx("span", { className: "rg__req", "aria-hidden": "true", children: "*" }),
        optional && /* @__PURE__ */ jsx("span", { className: "rg__optional", children: "(optional)" })
      ] }),
      helper && /* @__PURE__ */ jsx("p", { className: "rg__helper", children: helper })
    ] }),
    /* @__PURE__ */ jsx(LayoutGroup, { id: groupId, children: /* @__PURE__ */ jsxs(
      "div",
      {
        className: "rg__options",
        ref: optionsRef,
        onPointerLeave: () => {
          glide.leave();
          setHovered(null);
        },
        children: [
          variant === "rows" && /* @__PURE__ */ jsx(GlidePill, { className: "rg__hover", rect: glide.rect, active: glide.active }),
          options.map((opt) => {
            const selected = opt.value === value;
            const isDisabled = disabled || opt.disabled;
            return /* @__PURE__ */ jsxs(
              "label",
              {
                className: ["rg-opt", selected ? "is-selected" : "", isDisabled ? "is-disabled" : ""].filter(Boolean).join(" "),
                onPointerEnter: isDisabled ? void 0 : variant === "rows" ? (e) => glide.enter(e.currentTarget) : () => setHovered(opt.value),
                children: [
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      className: "rg-opt__input",
                      type: "radio",
                      name,
                      value: opt.value,
                      checked: selected,
                      disabled: isDisabled,
                      onChange: () => onChange && onChange(opt.value)
                    }
                  ),
                  variant === "cards" && hovered === opt.value && !selected && /* @__PURE__ */ jsx(
                    motion.span,
                    {
                      className: "rg__card-hover",
                      layoutId: "card-hover",
                      layout: "position",
                      transition: SM.t.layout,
                      "aria-hidden": "true",
                      ref: healHover.ref,
                      onLayoutAnimationComplete: healHover.onLayoutAnimationComplete
                    }
                  ),
                  variant === "cards" && selected && /* @__PURE__ */ jsx(
                    motion.span,
                    {
                      className: "rg__card-fill",
                      layoutId: "card-fill",
                      transition: SM.t.layout,
                      "aria-hidden": "true",
                      ref: healFill.ref,
                      onLayoutAnimationComplete: healFill.onLayoutAnimationComplete
                    }
                  ),
                  variant === "cards" && opt.icon && /* @__PURE__ */ jsx("span", { className: "rg-opt__icon", children: /* @__PURE__ */ jsx(IconSlot, { children: opt.icon }) }),
                  /* @__PURE__ */ jsx("span", { className: "rg-opt__control", children: /* @__PURE__ */ jsx("span", { className: "rg-opt__dot", children: selected && /* @__PURE__ */ jsx(
                    motion.span,
                    {
                      className: "rg__marker",
                      layoutId: "marker",
                      transition: SM.t.layout,
                      "aria-hidden": "true",
                      ref: healMarker.ref,
                      onLayoutAnimationComplete: healMarker.onLayoutAnimationComplete
                    }
                  ) }) }),
                  /* @__PURE__ */ jsxs("span", { className: "rg-opt__body", children: [
                    /* @__PURE__ */ jsx("span", { className: "rg-opt__label", children: opt.label }),
                    opt.description && /* @__PURE__ */ jsx("span", { className: "rg-opt__desc", children: opt.description })
                  ] })
                ]
              },
              opt.value
            );
          })
        ]
      }
    ) }),
    /* @__PURE__ */ jsx(Collapse, { open: !!error, fade: true, className: "rg__msg-wrap", children: /* @__PURE__ */ jsxs("div", { className: "rg__msg", children: [
      /* @__PURE__ */ jsx(Icon, { name: "warning-circle", size: "sm", weight: "fill" }),
      error
    ] }) })
  ] });
}

export { RadioGroup };
//# sourceMappingURL=radio-group.js.map
//# sourceMappingURL=radio-group.js.map