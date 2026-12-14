import * as react from 'react';
import { HTMLAttributes } from 'react';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';

interface PaginationProps {
    /** Accessible name for the nav landmark - name the list ("Posts"), not "pagination". @default 'Pagination' */
    label?: string;
    /** Items currently shown, 1-based inclusive: `[from, to]` (e.g. `[26, 50]`). */
    range: [number, number];
    /** Total item count - render `of N` only when the API reports one; omit for endless lists. */
    total?: number | null;
    /** A previous cursor exists. @default false */
    hasPrev?: boolean;
    /** A next cursor exists. @default false */
    hasNext?: boolean;
    /** Fired when the previous arrow is pressed. */
    onPrev?: () => void;
    /** Fired when the next arrow is pressed. */
    onNext?: () => void;
    /** A page fetch is in flight: both arrows go inert, the clicked arrow carries the spinner. @default false */
    loading?: boolean;
    /** Extra class(es) merged onto the root element. */
    className?: string;
    /** Standard <nav> attributes (style, data-*, aria-*, ...) forwarded to the root. */
    htmlProps?: Omit<HTMLAttributes<HTMLElement>, 'className'> & DataAttributes;
}
declare function Pagination({ label, range, total, hasPrev, hasNext, onPrev, onNext, loading, className, htmlProps, }: PaginationProps): react.JSX.Element;

export { Pagination, type PaginationProps };
