import * as react from 'react';
import { InputHTMLAttributes, ReactNode, CSSProperties } from 'react';
import { F as FieldMessagingProps } from './field-chrome-CqEXltN7.js';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';

/** The native <input> props TextField surfaces at the top level (the rest live in `htmlProps`). */
type TextFieldNative = Pick<InputHTMLAttributes<HTMLInputElement>, 'placeholder' | 'value' | 'onChange' | 'disabled' | 'readOnly' | 'maxLength' | 'minLength' | 'hidden' | 'pattern' | 'onKeyDown'>;
interface TextFieldOwnProps extends FieldMessagingProps, TextFieldNative {
    /** Leading icon - your own icon node (sized to the control). Decorative. */
    leadingIcon?: ReactNode;
    /** Show a clear button when there's a value. */
    clearable?: boolean;
    /** Control height: sm 28 - md 36 (default) - lg 40. */
    size?: 'sm' | 'md' | 'lg';
    /** Extra class(es) merged onto the field root. */
    className?: string;
    /** Inline styles merged onto the field root. */
    style?: CSSProperties;
    /** Available text like types */
    type?: 'text' | 'search' | 'email' | 'url' | 'password';
}
interface TextFieldProps extends TextFieldOwnProps {
    /** Standard <input> attributes (name, autoComplete, maxLength, aria-*, ...) forwarded to the input. */
    htmlProps?: Omit<InputHTMLAttributes<HTMLInputElement>, keyof TextFieldOwnProps | 'size'> & DataAttributes;
}
declare function TextField({ label, helper, error, warning, success, leadingIcon, clearable, size, value, htmlProps, className, style, optional, ...rest }: TextFieldProps): react.JSX.Element;

export { TextField, type TextFieldProps };
