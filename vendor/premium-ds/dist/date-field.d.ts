import * as react from 'react';
import { D as DateFieldBaseProps } from './field-shell-DMcu2xog.js';
import './timing-DqW5OPvI.js';
import './motion-scale-Canq4stZ.js';
import './dom-props-C0jrllBw.js';

interface DateFieldProps extends DateFieldBaseProps {
    /** Controlled value, 'YYYY-MM-DD'. */
    value?: string | null;
    /** Uncontrolled initial value, 'YYYY-MM-DD'. Use instead of `value`. @default null */
    defaultValue?: string | null;
    /** Fires on each day pick (commit is live), with the picked 'YYYY-MM-DD'. */
    onChange?: (value: string) => void;
    /** Trigger text shown when no date is picked. @default 'Pick a date' */
    placeholder?: string;
    /** IANA timezone name (e.g. 'Europe/Riga') - display context only, shown with its GMT offset in the footer. */
    timezone?: string;
    /** Earliest pickable date, 'YYYY-MM-DD', inclusive. */
    min?: string;
    /** Latest pickable date, 'YYYY-MM-DD', inclusive. */
    max?: string;
}
declare function DateField({ value, defaultValue, onChange, label, placeholder, timezone, min, max, required, invalid, message, disabled, className, htmlProps, animation, }: DateFieldProps): react.JSX.Element;

export { DateField, type DateFieldProps };
