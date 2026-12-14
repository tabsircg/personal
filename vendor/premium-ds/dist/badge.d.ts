import * as react from 'react';
import { ReactNode, CSSProperties, HTMLAttributes } from 'react';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';

type BadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';
interface BadgeOwnProps {
    /** Status hue. @default 'neutral' */
    tone?: BadgeTone;
    /** Surface. @default 'glass' */
    variant?: 'glass' | 'outline';
    /** @default 'md' */
    size?: 'sm' | 'md';
    /** Leading status dot. */
    dot?: boolean;
    /** Dot pulses (implies dot) - for in-progress status. */
    live?: boolean;
    /** Fully-rounded shape. */
    pill?: boolean;
    /** Optional leading <Icon> (overrides dot if both set). */
    icon?: ReactNode;
    /** Extra class(es) merged onto the chip. */
    className?: string;
    /** Inline styles merged onto the chip. */
    style?: CSSProperties;
    /** Chip label. */
    children?: ReactNode;
}
interface BadgeProps extends BadgeOwnProps {
    /** Standard <span> attributes (aria-*, data-*, title, ...) forwarded to the chip. */
    htmlProps?: Omit<HTMLAttributes<HTMLSpanElement>, keyof BadgeOwnProps> & DataAttributes;
}
declare function Badge({ tone, variant, size, dot, live, pill, icon, className, style, children, htmlProps, }: BadgeProps): react.JSX.Element;

export { Badge, type BadgeProps, type BadgeTone };
