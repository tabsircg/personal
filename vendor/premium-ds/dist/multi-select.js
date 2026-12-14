'use client';import { useListbox, SelectTrigger, ListboxPanel } from './chunk-VNU222YJ.js';
import './chunk-O3ZRVU5H.js';
import './chunk-DQZGGZYS.js';
import './chunk-DNLQEQRT.js';
import './chunk-FMDDQ4BK.js';
import './chunk-764AOT7U.js';
import './chunk-IWAAXF3R.js';
import './chunk-B2HIF5MS.js';
import './chunk-EAT7SVOQ.js';
import { CheckGlyph } from './chunk-5VSTYW2N.js';
import './chunk-N2OFUMWR.js';
import './chunk-TNMQDZEY.js';
import './chunk-BIWQXSKQ.js';
import { useControllable } from './chunk-6XDVQDAA.js';
import './select.css';
import { jsxs, jsx } from 'react/jsx-runtime';

function CheckboxTick({ checked }) {
  return /* @__PURE__ */ jsx("span", { className: "cbx", "aria-hidden": "true", children: /* @__PURE__ */ jsx(CheckGlyph, { checked, readOnly: true, tabIndex: -1 }) });
}
function MultiSelect({
  options = [],
  value: controlledValue,
  defaultValue = [],
  onChange,
  placeholder = "Select options",
  size = "default",
  disabled = false,
  invalid = false,
  loading = false,
  searchable = false,
  searchPlaceholder = "Filter options",
  leadingIcon = null,
  id,
  ariaLabel,
  htmlProps,
  animation
}) {
  const [value, setValue] = useControllable(
    controlledValue,
    defaultValue,
    onChange
  );
  const values = Array.isArray(value) ? value : [];
  const isSelected = (v) => values.indexOf(v) !== -1;
  const lb = useListbox({
    options,
    disabled,
    loading,
    searchable,
    id,
    idPrefix: "mselect-",
    isSelected,
    onCommit: (opt) => setValue(isSelected(opt.value) ? values.filter((v) => v !== opt.value) : [...values, opt.value], opt),
    closeOnCommit: false
  });
  const selectedOptions = lb.flat.filter((o) => isSelected(o.value));
  const isPlaceholder = !loading && selectedOptions.length === 0;
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ...htmlProps,
      className: htmlProps?.className ? "select " + htmlProps.className : "select",
      "data-multiple": "true",
      "data-size": size === "default" ? void 0 : size,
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
            leading: leadingIcon || selectedOptions.length === 1 && selectedOptions[0].icon || null,
            text: loading ? "Loading..." : isPlaceholder ? placeholder : selectedOptions[0].label,
            isPlaceholder,
            count: selectedOptions.length - 1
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
            multiple: true,
            animation,
            check: (sel) => /* @__PURE__ */ jsx(CheckboxTick, { checked: sel })
          }
        )
      ]
    }
  );
}

export { MultiSelect };
//# sourceMappingURL=multi-select.js.map
//# sourceMappingURL=multi-select.js.map