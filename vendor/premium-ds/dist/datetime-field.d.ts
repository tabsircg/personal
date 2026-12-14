import * as react from 'react';
import { D as DateFieldBaseProps } from './field-shell-DMcu2xog.js';
import './timing-DqW5OPvI.js';
import './motion-scale-Canq4stZ.js';
import './dom-props-C0jrllBw.js';

interface DateTimeFieldProps extends DateFieldBaseProps {
    /** Controlled value, 'YYYY-MM-DDTHH:mm'. */
    value?: string | null;
    /** Uncontrolled initial value, 'YYYY-MM-DDTHH:mm'. Use instead of `value`. @default null */
    defaultValue?: string | null;
    /** Fires once both date and time are set, with 'YYYY-MM-DDTHH:mm' (an incomplete half never commits). */
    onChange?: (value: string) => void;
    /** Trigger text shown when no value is picked. @default 'Pick date & time' */
    placeholder?: string;
    /** IANA timezone (e.g. 'Europe/Riga') - display context, shown in the footer. */
    timezone?: string;
    /** Lower bound - 'YYYY-MM-DD' or 'YYYY-MM-DDTHH:mm', inclusive. */
    min?: string;
    /** Upper bound - 'YYYY-MM-DD' or 'YYYY-MM-DDTHH:mm', inclusive. */
    max?: string;
    /** Time display only; storage stays 24h. Default '24h'. */
    format?: '24h' | '12h';
    /** ↑/↓ step granularity in minutes (typing is exact). Default 5. */
    minuteStep?: number;
}
declare function DateTimeField({ value, defaultValue, onChange, label, placeholder, timezone, min, max, format, minuteStep, required, invalid, message, disabled, className, htmlProps, animation, }: DateTimeFieldProps): react.JSX.Element;

export { DateTimeField, type DateTimeFieldProps };
