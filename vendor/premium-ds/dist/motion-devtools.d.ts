import * as react from 'react';

interface SlowmoState {
    /** 1 = real time. >1 = that many times slower (4 = quarter speed). */
    factor: number;
    /** Freeze motion in place - useful for inspecting a transition mid-flight. */
    paused: boolean;
}
interface SlowmoOptions {
    /** Also scale setTimeout/setInterval so duration-coupled JS cleanups don't truncate
     *  slowed CSS. Turn off if stretched app timers get in your way. @default true */
    scaleTimers: boolean;
}
/** Imperative control surface - drive slow-mo from a console, a hotkey, or the panel.
 *  Safe to call during SSR (no-ops the DOM work, still tracks state for hydration). */
declare const motionSlowmo: {
    /** Current state (a copy). */
    get(): SlowmoState;
    /** Merge a partial state. factor is clamped to [1, 64]. */
    set(patch: Partial<SlowmoState>): void;
    /** Tune engine behaviour (e.g. stop scaling timers). Applies immediately if active. */
    configure(patch: Partial<SlowmoOptions>): void;
    /** Convenience: back to real time and unpaused. */
    reset(): void;
    /** Subscribe to state changes; returns an unsubscribe fn. */
    subscribe(cb: (s: SlowmoState) => void): () => void;
};

type MotionDevtoolsPlacement = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
interface MotionDevtoolsProps {
    /** Which corner of the viewport to pin to. @default 'bottom-right' */
    placement?: MotionDevtoolsPlacement;
    /** Distance from the viewport edges, in px. @default 16 */
    offset?: number;
    /** Quick-select slow-down factors (1 = real time). @default [1, 2, 4, 8, 16] */
    presets?: number[];
    /** Upper bound of the fine slider. @default 16 */
    maxFactor?: number;
    /** Slow-down factor to start at. @default 1 */
    defaultFactor?: number;
    /** Scale setTimeout/setInterval too, so duration-coupled JS cleanups don't truncate
     *  slowed CSS. Exposed as a live toggle in the panel. @default true */
    scaleTimers?: boolean;
    /** Remember the chosen factor across reloads (localStorage). @default true */
    persist?: boolean;
    /** Start with the full panel open rather than collapsed to its header. @default false */
    defaultOpen?: boolean;
}
declare function MotionDevtools({ placement, offset, presets, maxFactor, defaultFactor, scaleTimers, persist, defaultOpen, }: MotionDevtoolsProps): react.ReactPortal;

export { MotionDevtools, type MotionDevtoolsPlacement, type MotionDevtoolsProps, type SlowmoState, MotionDevtools as default, motionSlowmo };
