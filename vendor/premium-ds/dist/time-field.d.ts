import * as react from 'react';
import { D as DateFieldBaseProps } from './field-shell-DMcu2xog.js';
import './timing-DqW5OPvI.js';
import './motion-scale-Canq4stZ.js';
import './dom-props-C0jrllBw.js';

interface TimeFieldProps extends DateFieldBaseProps {
    /** Controlled value, canonical 'HH:mm' (24h). */
    value?: string | null;
    /** Uncontrolled initial value, 'HH:mm' (24h). Use instead of `value`. @default null */
    defaultValue?: string | null;
    /** Fires live - the instant both segments exist. */
    onChange?: (value: string) => void;
    /** Field label rendered above the box; also the segments' `aria-label` fallback. */
    label?: string;
    /** Display only; storage stays 24h. Default '24h'. */
    format?: '24h' | '12h';
    /** ↑/↓ step granularity in minutes (typing is exact). Default 5. */
    minuteStep?: number;
    /** Lower bound 'HH:mm' - saturates, never errors. */
    min?: string;
    /** Upper bound 'HH:mm' - saturates, never errors. */
    max?: string;
}
declare function TimeField({ value, // controlled: 'HH:mm' | null
defaultValue, onChange, label, format, minuteStep, min, max, required, invalid, message, disabled, className, htmlProps, }: TimeFieldProps): react.JSX.Element;

export { TimeField, type TimeFieldProps };
