import * as react from 'react';
import { BadgeProps } from './badge.js';
import './dom-props-C0jrllBw.js';

interface CountBadgeProps extends Omit<BadgeProps, 'children'> {
    /** The chip content - stringified; in `roll` mode each digit becomes an odometer column. */
    value: string | number;
    /** Odometer: digits roll vertically on change. */
    roll?: boolean;
}
declare function CountBadge({ value, tone, roll, ...rest }: CountBadgeProps): react.JSX.Element;

export { CountBadge, type CountBadgeProps };
