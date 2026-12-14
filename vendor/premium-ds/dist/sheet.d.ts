import * as react from 'react';
import { ReactElement, HTMLAttributes, ReactNode } from 'react';
import { D as DisableableAnimation } from './timing-DqW5OPvI.js';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';
import './motion-scale-Canq4stZ.js';

interface SheetProps {
    /** Controlled open state. Omit to stay uncontrolled. */
    open?: boolean;
    /** Initial state when uncontrolled. Default false. */
    defaultOpen?: boolean;
    /** Fires whenever the open state changes. Pair with `open` for controlled use. */
    onOpenChange?: (open: boolean) => void;
    /** Cloned to open the sheet on click. */
    trigger?: ReactElement | null;
    /** Edge the sheet slides in from. Default 'right'. */
    side?: 'right' | 'bottom';
    /** Scrim/Esc dismissal + drag-to-edge. Default true. */
    dismissible?: boolean;
    /** Render no wrapper - your DOM-element child becomes the panel. Default false. */
    asChild?: boolean;
    /** Base id for the panel; drives the trigger's `aria-controls`. Auto-generated when omitted. */
    id?: string;
    /** Standard attributes (className, style, data-*, ...) forwarded to the sheet panel. */
    htmlProps?: HTMLAttributes<HTMLDivElement> & DataAttributes;
    /** Open/close timing - motion tokens only, or `null` to disable. @default open 'slow'/'entrance', close 'base'/'exit' */
    animation?: DisableableAnimation;
    /** The ENTIRE surface - paint AND semantics. Function form receives { close }. */
    children: ReactNode | ((api: {
        close: () => void;
    }) => ReactNode);
}
declare function Sheet({ open: controlledOpen, defaultOpen, onOpenChange, trigger, side, dismissible, asChild, id, htmlProps, animation, children, }: SheetProps): react.JSX.Element;

export { Sheet, type SheetProps };
