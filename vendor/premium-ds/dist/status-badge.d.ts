import * as react from 'react';
import { BadgeProps } from './badge.js';
import './dom-props-C0jrllBw.js';

type PostStatus = 'draft' | 'scheduled' | 'processing' | 'published' | 'failed';
declare const POST_STATUS: Record<PostStatus, {
    tone: BadgeProps['tone'];
    label: string;
    live?: boolean;
}>;
interface StatusBadgeProps extends Omit<BadgeProps, 'children' | 'tone'> {
    /** Lifecycle state - maps to a canonical `tone` + label (`processing` also pulses live). Unknown falls back to `draft`. */
    status: PostStatus;
    /** Morph in place as `status` changes instead of swapping. */
    morph?: boolean;
}
declare function StatusBadge({ status, morph, ...rest }: StatusBadgeProps): react.JSX.Element;

export { POST_STATUS, type PostStatus, StatusBadge, type StatusBadgeProps };
