import * as react from 'react';
import { Ref, ReactNode, CSSProperties, ButtonHTMLAttributes } from 'react';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';

interface ButtonOwnProps {
    /** Visual weight / intent. `unstyled` emits base chrome only (sizing, focus ring,
     *  layout) with no skin - for local re-skins via `className`, e.g. Alert's tone action. @default 'primary' */
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'link' | 'unstyled';
    /** Forwarded to the underlying <button> (React 19 ref-as-prop). */
    ref?: Ref<HTMLButtonElement>;
    /** Control height. sm 28px - md 36px (default) - lg 40px. @default 'md' */
    size?: 'sm' | 'md' | 'lg' | 'icon';
    /** `submit` / `reset` / `button`. @default 'button' */
    type?: 'button' | 'submit' | 'reset';
    /** Disable the control (also implied by `loading`). */
    disabled?: boolean;
    /** Loading - swaps content for a spinner and makes the button inert. */
    loading?: boolean;
    /** Leading icon node (e.g. a 16px <Icon>). Sized & aligned by the component. */
    iconLeft?: ReactNode;
    /** Trailing icon node. */
    iconRight?: ReactNode;
    /** Stretch to fill the container width. */
    fullWidth?: boolean;
    /** Extra class(es) merged onto the button. */
    className?: string;
    /** Inline styles merged onto the button. */
    style?: CSSProperties;
    /** Button label. */
    children?: ReactNode;
    /** Click handler */
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    /** Pointer handler */
    onPointerDown?: React.PointerEventHandler<HTMLButtonElement>;
}
interface ButtonProps extends ButtonOwnProps {
    /** Standard <button> attributes (onClick, name, form, aria-*, data-*, ...) forwarded verbatim. */
    htmlProps?: Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps> & DataAttributes;
}
declare function Button({ variant, size, type, disabled, loading, iconLeft, iconRight, fullWidth, className, style, children, onClick, ref, onPointerDown, htmlProps, }: ButtonProps): react.JSX.Element;

export { Button, type ButtonProps };
