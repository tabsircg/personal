import * as react from 'react';
import { ReactElement, HTMLAttributes, ReactNode } from 'react';
import { D as DisableableAnimation } from './timing-DqW5OPvI.js';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';
import './motion-scale-Canq4stZ.js';

interface PopoverProps {
    /** Controlled open state. Omit to stay uncontrolled. */
    open?: boolean;
    /** Initial state when uncontrolled. Default false. */
    defaultOpen?: boolean;
    /** Fires whenever the open state changes. Pair with `open` for controlled use. */
    onOpenChange?: (open: boolean) => void;
    /** Cloned to toggle the panel; required as the anchor. */
    trigger?: ReactElement | null;
    /** Preferred side; flips to the opposite side when cramped. Default 'bottom'. */
    side?: 'top' | 'bottom' | 'left' | 'right';
    /** Cross-axis alignment against the trigger. Default 'start'. */
    align?: 'start' | 'center' | 'end';
    /** Caret tracking the trigger center. Default false. */
    arrow?: boolean;
    /** Esc + outside-press dismissal. Default true. */
    dismissible?: boolean;
    /** Render no wrapper - your DOM-element child becomes the panel. Default false. */
    asChild?: boolean;
    /** Base id for the panel; drives the trigger's `aria-controls`. Auto-generated when omitted. */
    id?: string;
    /** Standard attributes (className, style, data-*, ...) forwarded to the popover panel. */
    htmlProps?: HTMLAttributes<HTMLDivElement> & DataAttributes;
    /** Open/close timing - motion tokens only, or `null` to disable. @default open 'base'/'entrance', close 'fast'/'exit' */
    animation?: DisableableAnimation;
    /** The ENTIRE surface - paint AND semantics. Function form receives { close }. */
    children: ReactNode | ((api: {
        close: () => void;
    }) => ReactNode);
}
declare function Popover({ open: controlledOpen, defaultOpen, onOpenChange, trigger, side, align, arrow, dismissible, asChild, id, htmlProps, animation, children, }: PopoverProps): react.JSX.Element;

export { Popover, type PopoverProps };
