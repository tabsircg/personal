import { D as DurationToken, E as EaseToken } from './motion-scale-Canq4stZ.js';

interface MotionTransition {
    type?: 'spring' | 'tween' | 'inertia' | 'keyframes';
    duration?: number;
    ease?: Bezier | 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'circIn' | 'circOut' | 'circInOut' | 'backIn' | 'backOut' | 'backInOut' | 'anticipate';
    bounce?: number;
    visualDuration?: number;
    delay?: number;
}
type Bezier = [number, number, number, number];

interface MotionTokens {
    /** seconds - fast 0.14 - base 0.2 - slow 0.3 - slower 0.45 - slowest 0.9 */
    dur: Record<DurationToken, number>;
    ease: Record<EaseToken, Bezier>;
    /** ready-made Motion transitions */
    t: {
        enter: MotionTransition;
        exit: MotionTransition;
        layout: MotionTransition;
        settle: MotionTransition;
    };
    reduced: boolean;
}
declare const UIMotion: MotionTokens;

export { type Bezier, DurationToken, EaseToken, type MotionTokens, type MotionTransition, UIMotion, UIMotion as default };
