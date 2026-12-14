import { HTMLAttributes } from 'react';
import { D as DisableableAnimation } from './timing-DqW5OPvI.js';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';

interface DateFieldBaseProps {
    /** Field label rendered above the trigger. */
    label?: string;
    /** Asterisk on the label. @default false */
    required?: boolean;
    /** Danger border + message color (.fld is-error). @default false */
    invalid?: boolean;
    /** Helper / error text under the field. */
    message?: string;
    /** Disable the field. @default false */
    disabled?: boolean;
    /** Extra class on the field shell root. */
    className?: string;
    /** Standard <div> attributes (style, data-*, aria-*, ...) forwarded to the field shell root. */
    htmlProps?: HTMLAttributes<HTMLDivElement> & DataAttributes;
    /** Popover open/close timing - motion tokens only, or `null` to disable. (Not used by TimeField, which is inline.) */
    animation?: DisableableAnimation;
}

export type { DateFieldBaseProps as D };
