import { D as DurationToken, E as EaseToken } from './motion-scale-Canq4stZ.js';

type TimingDirection = 'open' | 'close';
/** One token for both directions, or split per direction; an omitted direction keeps its default. */
type Timing<Token extends string> = Token | {
    [D in TimingDirection]?: Token;
};
/** Timing of an open/close transition, constrained to the motion token vocabulary -
 *  see DurationToken / EaseToken for what each token means. */
interface AnimationTiming {
    /** Duration token(s); an omitted field or direction keeps the component's default. */
    duration?: Timing<DurationToken>;
    /** Ease token(s); an omitted field or direction keeps the component's default. */
    ease?: Timing<EaseToken>;
}
/** The `animation` prop shape: tokens to retime, omit for the component's defaults, or
 *  `null` to disable the transition entirely (it plays instantly). */
type DisableableAnimation = AnimationTiming | null;
/** Extend this to expose the timing API on a component; redeclare `animation`
 *  to document the component's own default tokens. */
interface TimingProps {
    /** Transition timing - motion tokens only, each field a single token or { open, close };
     *  `null` disables the transition (it plays instantly). */
    animation?: DisableableAnimation;
}

export type { AnimationTiming as A, DisableableAnimation as D, TimingProps as T, Timing as a };
