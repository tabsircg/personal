import * as react from 'react';
import { CSSProperties, HTMLAttributes } from 'react';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';

interface OtpFieldOwnProps {
    /** Number of slots. @default 6 */
    length?: number;
    /** Controlled value (digit string). */
    value?: string;
    /** Called with the next value string. */
    onChange?: (value: string) => void;
    /** Insert a separator every N slots (e.g. 3 - "-------"). */
    group?: number;
    /** Error state (red slots + ring). */
    error?: boolean;
    /** Disable every slot. */
    disabled?: boolean;
    /** Compact slot sizing. Only `sm`; omit for default. */
    size?: 'sm';
    /** Extra class(es) appended to the root wrapper. */
    className?: string;
    /** Inline styles merged onto the root wrapper. */
    style?: CSSProperties;
}
interface OtpFieldProps extends OtpFieldOwnProps {
    /** Standard <div> attributes (aria-*, data-*, ...) forwarded to the root wrapper. */
    htmlProps?: Omit<HTMLAttributes<HTMLDivElement>, keyof OtpFieldOwnProps> & DataAttributes;
}
declare function OtpField({ length, value, onChange, group, error, disabled, size, className, style, htmlProps, }: OtpFieldProps): react.JSX.Element;

export { OtpField, type OtpFieldProps };
