import * as react from 'react';
import { D as DateFieldBaseProps } from './field-shell-DMcu2xog.js';
import './timing-DqW5OPvI.js';
import './motion-scale-Canq4stZ.js';
import './dom-props-C0jrllBw.js';

/** A date range as wall-clock 'YYYY-MM-DD' endpoints, inclusive. */
interface DateRange {
    /** Range start, inclusive - `'YYYY-MM-DD'`. */
    start: string;
    /** Range end, inclusive - `'YYYY-MM-DD'`. Never before `start`. */
    end: string;
}

interface DateRangeFieldProps extends DateFieldBaseProps {
    /** Controlled value - both endpoints, or null when empty. */
    value?: DateRange | null;
    /** Uncontrolled initial range. Use instead of `value`. @default null */
    defaultValue?: DateRange | null;
    /** Fires only on a COMPLETE range (a lone anchor never commits). */
    onChange?: (value: DateRange) => void;
    /** Trigger text shown when no range is picked. @default 'Pick a date range' */
    placeholder?: string;
    /** IANA timezone (e.g. 'Europe/Riga') - display context, shown in the footer. */
    timezone?: string;
    /** Earliest pickable date, 'YYYY-MM-DD', inclusive. */
    min?: string;
    /** Latest pickable date, 'YYYY-MM-DD', inclusive. */
    max?: string;
}
declare function DateRangeField({ value, defaultValue, onChange, label, placeholder, timezone, min, max, required, invalid, message, disabled, className, htmlProps, animation, }: DateRangeFieldProps): react.JSX.Element;

export { type DateRange, DateRangeField, type DateRangeFieldProps };
