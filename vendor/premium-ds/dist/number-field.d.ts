import * as react from 'react';
import { ReactNode, CSSProperties, InputHTMLAttributes } from 'react';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';

interface NumberFieldOwnProps {
    /** Id wired to the input and the label's `htmlFor`. */
    id?: string;
    /** Label text (sentence case). */
    label?: ReactNode;
    /** Neutral helper text - shown below when there's no error. */
    helper?: ReactNode;
    /** Error message + error state. */
    error?: ReactNode;
    /** Unit suffix shown inside the field (e.g. "days", "%"). */
    unit?: string;
    /** Minimum value - steps and committed typing clamp up to this; the decrease stepper disables here. @default 0 */
    min?: number;
    /** Maximum value - steps and committed typing clamp down to this; the increase stepper disables here. @default Infinity */
    max?: number;
    /** Amount added/removed per ArrowUp/ArrowDown press and per caret stepper click. Decimals work. @default 1 */
    step?: number;
    /** Controlled numeric value. Omit for uncontrolled (use `defaultValue`). */
    value?: number | string;
    /** Uncontrolled initial value. Use instead of `value`. @default 0 */
    defaultValue?: number;
    /** Called with the next clamped number. */
    onChange?: (value: number) => void;
    /** Control height: sm - md (default) - lg. */
    size?: 'sm' | 'md' | 'lg';
    /** Extra class(es) merged onto the field root. */
    className?: string;
    /** Inline styles merged onto the field root. */
    style?: CSSProperties;
}
interface NumberFieldProps extends NumberFieldOwnProps {
    /** Standard <input> attributes (name, aria-*, ...) forwarded to the input. */
    htmlProps?: Omit<InputHTMLAttributes<HTMLInputElement>, keyof NumberFieldOwnProps | 'size' | 'value' | 'onChange' | 'min' | 'max' | 'step'> & DataAttributes;
}
declare function NumberField({ id, label, helper, error, unit, min, max, step, value, defaultValue, onChange, size, className, style, htmlProps, }: NumberFieldProps): react.JSX.Element;

export { NumberField, type NumberFieldProps };
