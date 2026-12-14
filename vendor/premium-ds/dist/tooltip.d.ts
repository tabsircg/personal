import * as react from 'react';
import { ReactNode, ReactElement, HTMLAttributes } from 'react';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';

type Placement = 'top' | 'bottom' | 'left' | 'right';

interface TooltipProps {
    /** The hint - a string or small node; never interactive content. */
    content: ReactNode;
    /** Optional keyboard hint, rendered as mono metadata ("⌘↩", "S"). */
    shortcut?: string | null;
    /** Preferred side; flips automatically when out of viewport room. */
    placement?: Placement;
    /** Suppress the tooltip entirely (trigger renders untouched). */
    disabled?: boolean;
    /** ms before a cold hover shows; warm hovers + focus are instant. Default 350. */
    openDelay?: number;
    /** ms the bubble lingers after leaving (bridges moving to a neighbour). Default 140. */
    closeDelay?: number;
    /** Skip the wrapper - clone the child and merge handlers + ref onto it (child must take a ref). Default false. */
    asChild?: boolean;
    /** Stable id for this trigger's store entry + `aria-describedby`. Auto-generated when omitted. */
    id?: string;
    /** Exactly one element; any element works by default, asChild requires one that accepts a ref. */
    children: ReactElement;
    /** Standard <span> attributes forwarded to the anchor wrapper (default mode only; ignored with `asChild`, which has no wrapper). */
    htmlProps?: HTMLAttributes<HTMLSpanElement> & DataAttributes;
}
declare function Tooltip({ content, shortcut, placement, disabled, openDelay, closeDelay, asChild, id, children, htmlProps, }: TooltipProps): react.JSX.Element;

export { Tooltip, type TooltipProps };
