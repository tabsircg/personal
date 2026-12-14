import * as react from 'react';
import { ReactNode, CSSProperties, FieldsetHTMLAttributes } from 'react';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';

interface RadioOption {
    /** The stored value - what `onChange` returns and `value` matches. */
    value: string;
    /** Visible label (sentence case). */
    label: ReactNode;
    /** Optional secondary line (muted) explaining the choice. */
    description?: ReactNode;
    /** Leading icon - your own node. CARDS only; ignored for rows. */
    icon?: ReactNode;
    /** Disable just this option. */
    disabled?: boolean;
}
interface RadioGroupOwnProps {
    /** Shared radio name - ties the options into one keyboard group. Required. */
    name: string;
    /** The selected value (controlled). */
    value?: string;
    /** Called with the chosen option's `value`. */
    onChange?: (value: string) => void;
    /** Group label / legend (sentence case). */
    label?: ReactNode;
    /** Persistent context shown under the legend, before the options. */
    helper?: ReactNode;
    /** Group-level error (e.g. required). Sets the error state + reveals the message. */
    error?: ReactNode;
    /** Show a danger `*` after the label. */
    required?: boolean;
    /** Show a muted "(optional)" after the label. */
    optional?: boolean;
    /** Skin: quiet rows (default) or selectable cards. */
    variant?: 'rows' | 'cards';
    /** Lay options out in a line instead of a stack. */
    orientation?: 'vertical' | 'horizontal';
    /** Control size: sm (dot 16) - md (default, dot 18). */
    size?: 'sm' | 'md';
    /** Disable the whole group. */
    disabled?: boolean;
    /** The options to choose between. */
    options: RadioOption[];
    /** Extra class(es) merged onto the root element. */
    className?: string;
    /** Inline styles merged onto the root element. */
    style?: CSSProperties;
}
interface RadioGroupProps extends RadioGroupOwnProps {
    /** Standard <fieldset> attributes (aria-*, data-*, ...) forwarded to the root. */
    htmlProps?: Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, keyof RadioGroupOwnProps> & DataAttributes;
}
declare function RadioGroup({ name, value, onChange, label, helper, error, required, optional, variant, orientation, size, disabled, options, className, style, htmlProps, }: RadioGroupProps): react.JSX.Element;

export { RadioGroup, type RadioGroupProps, type RadioOption };
