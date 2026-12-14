import * as react from 'react';
import { ReactNode, ChangeEventHandler, CSSProperties, InputHTMLAttributes } from 'react';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';

interface ToggleOwnProps {
    /** Controlled checked state. Omit for uncontrolled (use `defaultChecked`). */
    checked?: boolean;
    /** Uncontrolled initial state. */
    defaultChecked?: boolean;
    /** Disabled - inert and de-emphasized (faded track, retains its position). */
    disabled?: boolean;
    /** Track size: `md` 36x20 - `sm` 28x16 for dense settings/table rows. @default 'md' */
    size?: 'sm' | 'md';
    /** Label text beside the track. */
    label?: ReactNode;
    /** Optional secondary line under the label (settings rows). */
    description?: ReactNode;
    /** Fires on flip - read `e.target.checked`. */
    onChange?: ChangeEventHandler<HTMLInputElement>;
    /** Extra class(es) merged onto the root label. */
    className?: string;
    /** Inline styles merged onto the root label. */
    style?: CSSProperties;
}
interface ToggleProps extends ToggleOwnProps {
    /** Standard <input> attributes (name, value, required, aria-*, ...) forwarded to the switch input. */
    htmlProps?: Omit<InputHTMLAttributes<HTMLInputElement>, keyof ToggleOwnProps | 'type'> & DataAttributes;
}
declare function Toggle({ checked, defaultChecked, disabled, size, label, description, className, style, onChange, htmlProps, }: ToggleProps): react.JSX.Element;

export { Toggle, type ToggleProps };
