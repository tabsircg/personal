import { JSX, CSSProperties, ReactNode, HTMLAttributes } from 'react';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';
import { D as DurationToken, E as EaseToken } from './motion-scale-Canq4stZ.js';
import { T as TimingProps, D as DisableableAnimation, A as AnimationTiming, a as Timing } from './timing-DqW5OPvI.js';

/** Motion-scale duration tokens - the only values Collapse timing accepts. */
type CollapseDuration = DurationToken;
/** Motion-scale ease tokens - the only values Collapse timing accepts. */
type CollapseEase = EaseToken;
/** One token for both directions, or split per direction; an omitted direction keeps its default. */
type CollapseTiming<Token extends string> = Timing<Token>;
/** Grouped `{ duration, ease }` timing for the size/fade transition. */
type CollapseAnimation = AnimationTiming;
interface CollapseOwnProps extends TimingProps {
    /** Open/closed state. Closed content is also removed from the tab order, the accessibility
     *  tree and hit-testing once the exit transition completes; reopening restores it before
     *  the entrance runs. */
    open?: boolean;
    /** Axis to animate. @default 'height' */
    axis?: 'height' | 'width';
    /** Also cross-fade contents while resizing; follows `duration` / `ease`. */
    fade?: boolean;
    /** Class applied to the inner measured wrapper - the clipping element (overflow: hidden).
     *  Content whose focus ring sits flush to its edge needs padding there, or the ring clips. */
    innerClassName?: string;
    /** Size (and fade) transition timing - motion tokens only, each field one token or
     *  `{ open, close }`, e.g. `{ duration: { close: 'fast' }, ease: { close: 'exit' } }`.
     *  `null` disables the transition (open/close snap instantly).
     *  @default duration 'slow' + ease 'entrance' (fade-out: 'base' + 'standard') */
    animation?: DisableableAnimation;
    /**
     * What html tag to render as
     */
    As?: keyof JSX.IntrinsicElements;
    /** Extra class(es) merged onto the root. */
    className?: string;
    /** Inline styles merged onto the root (composed with the timing custom properties). */
    style?: CSSProperties;
    /** The collapsing content. */
    children?: ReactNode;
}
interface CollapseProps extends CollapseOwnProps {
    /** Standard <div> attributes (aria-*, data-*, ...) forwarded to the root. */
    htmlProps?: Omit<HTMLAttributes<HTMLDivElement>, keyof CollapseOwnProps> & DataAttributes;
}
declare function Collapse({ open, axis, fade, animation, className, innerClassName, style, children, As, htmlProps, }: CollapseProps): JSX.Element;

export { Collapse, type CollapseAnimation, type CollapseDuration, type CollapseEase, type CollapseProps, type CollapseTiming };
