import * as react from 'react';
import { ReactNode, CSSProperties, ButtonHTMLAttributes } from 'react';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';

interface ToggleTagOwnProps {
    /** Chip content; the label shown beside the tick or `icon`. */
    children: ReactNode;
    /** Controlled selected value. Omit for uncontrolled. */
    selected?: boolean;
    /** Uncontrolled initial value. */
    defaultSelected?: boolean;
    /** Fires with the next value on every toggle. */
    onChange?: (selected: boolean) => void;
    /** Your own icon node; replaces the tick. Selected state reads from the wash. */
    icon?: ReactNode | null;
    /** Optional result count - rendered mono/tabular. */
    count?: ReactNode;
    /** 'md' = 28px (default) - 'sm' = 24px for dense rows. */
    size?: 'md' | 'sm';
    /** Disable the button, blocking toggles. @default false */
    disabled?: boolean;
    /** Extra class(es) merged onto the root element. */
    className?: string;
    /** Inline styles merged onto the root element. */
    style?: CSSProperties;
}
/** ToggleTag - the on/off filter chip (<button aria-pressed>). */
interface ToggleTagProps extends ToggleTagOwnProps {
    /** Standard <button> attributes forwarded to the chip. */
    htmlProps?: Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ToggleTagOwnProps> & DataAttributes;
}
declare function ToggleTag({ children, selected: selectedProp, defaultSelected, onChange, icon, count, size, disabled, className, style, htmlProps, }: ToggleTagProps): react.JSX.Element;

export { ToggleTag, type ToggleTagProps };
