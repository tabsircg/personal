'use client';import { useListbox, SelectTrigger, ListboxPanel } from './chunk-VNU222YJ.js';
import './chunk-O3ZRVU5H.js';
import './chunk-DQZGGZYS.js';
import './chunk-DNLQEQRT.js';
import './chunk-FMDDQ4BK.js';
import './chunk-764AOT7U.js';
import './chunk-IWAAXF3R.js';
import './chunk-B2HIF5MS.js';
import './chunk-EAT7SVOQ.js';
import './chunk-N2OFUMWR.js';
import './chunk-TNMQDZEY.js';
import './chunk-BIWQXSKQ.js';
import { useControllable } from './chunk-6XDVQDAA.js';
import './select.css';
import { jsxs, jsx } from 'react/jsx-runtime';

function Select({
  options = [],
  value: controlledValue,
  defaultValue = null,
  onChange,
  placeholder = "Select an option",
  size = "md",
  disabled = false,
  invalid = false,
  loading = false,
  searchable = false,
  searchPlaceholder = "Filter options",
  leadingIcon = null,
  id,
  ariaLabel,
  htmlProps,
  animation,
  triggerProps,
  showCheck = true
}) {
  const [value, setValue] = useControllable(controlledValue, defaultValue, onChange);
  const lb = useListbox({
    options,
    disabled,
    loading,
    searchable,
    id,
    idPrefix: "select-",
    isSelected: (v) => v === value && value != null,
    onCommit: (opt) => setValue(opt.value, opt),
    closeOnCommit: true
  });
  const selected = lb.flat.find((o) => o.value === value) || null;
  const isPlaceholder = !loading && !selected;
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ...htmlProps,
      className: htmlProps?.className ? "select " + htmlProps.className : "select",
      "data-size": size,
      "data-open": lb.open ? "true" : void 0,
      "data-disabled": disabled ? "true" : void 0,
      "data-invalid": invalid ? "true" : void 0,
      "data-loading": loading ? "true" : void 0,
      children: [
        /* @__PURE__ */ jsx(
          SelectTrigger,
          {
            lb,
            disabled,
            invalid,
            ariaLabel,
            leading: leadingIcon || selected && selected.icon || null,
            text: loading ? "Loading..." : isPlaceholder ? placeholder : selected.label,
            isPlaceholder,
            ...triggerProps
          }
        ),
        /* @__PURE__ */ jsx(
          ListboxPanel,
          {
            lb,
            loading,
            searchable,
            searchPlaceholder,
            ariaLabel,
            animation,
            size,
            ...!showCheck && { check: () => null }
          }
        )
      ]
    }
  );
}

export { Select };
//# sourceMappingURL=select.js.map
//# sourceMappingURL=select.js.map