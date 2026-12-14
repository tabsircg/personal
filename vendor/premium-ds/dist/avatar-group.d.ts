import * as react from 'react';
import { ReactNode, CSSProperties, HTMLAttributes } from 'react';
import { AvatarSize } from './avatar.js';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';

interface AvatarGroupOwnProps {
    /** The `Avatar` elements to stack; each is cloned to force `size`, then sliced to `max`. */
    children: ReactNode;
    /** Max visible avatars before "+N" overflow chip. Default 5. */
    max?: number;
    /** Uniform size applied to all children. Default 'md'. */
    size?: AvatarSize;
    /** Extra class(es) merged onto the group wrapper. */
    className?: string;
    /** Inline styles merged onto the group wrapper. */
    style?: CSSProperties;
}
interface AvatarGroupProps extends AvatarGroupOwnProps {
    /** Standard <span> attributes forwarded to the group wrapper. */
    htmlProps?: Omit<HTMLAttributes<HTMLSpanElement>, keyof AvatarGroupOwnProps> & DataAttributes;
}
declare function AvatarGroup({ children, max, size, className, style, htmlProps }: AvatarGroupProps): react.JSX.Element;

export { AvatarGroup, type AvatarGroupProps };
