'use client';import { DtpPanel } from './chunk-T5IOIWOD.js';
import { displayDay } from './chunk-WLPDZKS7.js';
import { FieldTrigger, FieldShell } from './chunk-VVRVC5MQ.js';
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
import { jsx } from 'react/jsx-runtime';

function DateField({
  value,
  defaultValue = null,
  onChange,
  label,
  placeholder = "Pick a date",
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
  const trigger = /* @__PURE__ */ jsx(FieldTrigger, { display: displayDay(val), placeholder, disabled });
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
      children: /* @__PURE__ */ jsx(Popover, { trigger, side: "bottom", align: "start", animation, children: (api) => /* @__PURE__ */ jsx(DtpPanel, { val, commit, close: api.close, min, max, timezone, label }) })
    }
  );
}

export { DateField };
//# sourceMappingURL=date-field.js.map
//# sourceMappingURL=date-field.js.map