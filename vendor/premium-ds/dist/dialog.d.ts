import * as react from 'react';
import { ReactElement, ReactNode, HTMLAttributes } from 'react';
import { D as DisableableAnimation } from './timing-DqW5OPvI.js';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';
import './motion-scale-Canq4stZ.js';

interface DialogProps {
    /** Controlled open state. Omit for uncontrolled (use defaultOpen + trigger). */
    open?: boolean;
    /** Initial open state when uncontrolled. @default false */
    defaultOpen?: boolean;
    /** Fires whenever the open state changes. Pair with `open` for controlled use. */
    onOpenChange?: (open: boolean) => void;
    /** Optional element cloned to open the dialog on click (uncontrolled ergonomics). */
    trigger?: ReactElement | null;
    /** Header title - rendered as the `<h2>` and wired to `aria-labelledby`. */
    title?: ReactNode;
    /** Subtext under the title - wired to `aria-describedby`. @default null */
    description?: ReactNode;
    /** Panel width. @default 'md' */
    size?: 'sm' | 'md' | 'lg';
    /** 'danger' tints the header icon badge + is the convention for destructive confirms. */
    tone?: 'default' | 'danger';
    /** Your own icon node for the header badge (alert dialogs). */
    icon?: ReactNode;
    /** Close button + backdrop/Esc dismissal. Default true. */
    dismissible?: boolean;
    /** Action row - a node, or a render fn `(close) => node` so uncontrolled dialogs can dismiss. */
    footer?: ReactNode | ((close: () => void) => ReactNode);
    /** Dialog body - scrolls when tall; its scroll edges flag the header lift + footer divider. */
    children?: ReactNode;
    /** Base id for the surface + its title/desc aria ids. Auto-generated when omitted. */
    id?: string;
    /** Standard attributes (className, style, data-*, ...) forwarded to the dialog `<section>`. */
    htmlProps?: HTMLAttributes<HTMLElement> & DataAttributes;
    /** Open/close timing - motion tokens only, or `null` to disable. @default open 'slow'/'entrance', close 'base'/'standard' */
    animation?: DisableableAnimation;
}
declare function Dialog({ open, defaultOpen, onOpenChange, trigger, title, description, size, tone, icon, dismissible, footer, children, id, htmlProps, animation, }: DialogProps): react.JSX.Element;

export { Dialog, type DialogProps };
