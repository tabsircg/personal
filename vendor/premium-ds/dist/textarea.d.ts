import * as react from 'react';
import { TextareaHTMLAttributes, ChangeEventHandler, ReactNode, CSSProperties } from 'react';
import { F as FieldMessagingProps } from './field-chrome-CqEXltN7.js';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';

/** The native <textarea> props Textarea surfaces at the top level (the rest live in `htmlProps`). */
type TextareaNative = Pick<TextareaHTMLAttributes<HTMLTextAreaElement>, 'placeholder' | 'disabled' | 'readOnly' | 'onKeyDown'>;
interface TextareaOwnProps extends FieldMessagingProps, TextareaNative {
    /** Controlled text value. @default '' */
    value?: string;
    /** Change handler - fired on each edit with the textarea change event. */
    onChange?: ChangeEventHandler<HTMLTextAreaElement>;
    /** Fired on ⌘/Ctrl+Enter with the current text. */
    onSubmit?: (value: string) => void;
    /** Soft char limit: shows the meter + over-limit highlight. Does NOT truncate (use native maxLength for a hard stop). */
    max?: number;
    /** Rows shown before auto-grow kicks in. @default 3 */
    minRows?: number;
    /** Row cap - grows up to this, then the box scrolls. @default 10 */
    maxRows?: number;
    /** Remaining-chars threshold that flips the meter amber. Default 20. */
    warnAt?: number;
    /** Footer hint, left of the meter - e.g. a ⌘↵ affordance. */
    hint?: ReactNode;
    /** md (default) - lg (prominent composer). */
    size?: 'md' | 'lg';
    /** Extra class(es) merged onto the field root. */
    className?: string;
    /** Inline styles merged onto the field root. */
    style?: CSSProperties;
}
interface TextareaProps extends TextareaOwnProps {
    /** Standard <textarea> attributes (name, maxLength, aria-*, onKeyDown, ...) forwarded to the textarea. */
    htmlProps?: Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, keyof TextareaOwnProps | 'rows'> & DataAttributes;
}
declare function Textarea({ id, label, required, optional, placeholder, helper, error, warning, success, value, onChange, onKeyDown, onSubmit, max, minRows, maxRows, warnAt, hint, size, disabled, readOnly, className, style, htmlProps, }: TextareaProps): react.JSX.Element;

export { Textarea, type TextareaProps };
