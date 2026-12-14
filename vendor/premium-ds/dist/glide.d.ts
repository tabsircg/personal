import * as react from 'react';
import { HTMLAttributes, RefObject } from 'react';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';
import { MotionTokens } from './motion-tokens.js';
import './motion-scale-Canq4stZ.js';

interface GlideRect {
    x: number;
    y: number;
    width: number;
    height: number;
}
interface GlideApi {
    rect: GlideRect | null;
    active: boolean;
    enter: (el: HTMLElement | null) => void;
    leave: () => void;
}
declare function useGlide<T extends HTMLElement = HTMLElement>(containerRef: RefObject<T | null>): GlideApi;
declare function useLayoutSelfHeal<T extends HTMLElement = HTMLElement>(): {
    ref: RefObject<T>;
    onLayoutAnimationComplete: () => void;
};
interface GlidePillProps {
    className?: string;
    rect: GlideRect | null;
    active: boolean;
    motionToken?: keyof MotionTokens['t'];
    /** Standard <span> attributes forwarded to the pill (decorative; aria-hidden). */
    htmlProps?: HTMLAttributes<HTMLSpanElement> & DataAttributes;
}
declare function GlidePill({ className, rect, active, motionToken, htmlProps }: GlidePillProps): react.JSX.Element;

export { type GlideApi, GlidePill, type GlidePillProps, type GlideRect, useGlide, useLayoutSelfHeal };
