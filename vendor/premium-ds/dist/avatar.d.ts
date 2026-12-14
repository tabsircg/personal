import * as react from 'react';
import { ReactNode, CSSProperties, HTMLAttributes } from 'react';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type AvatarShape = 'circle' | 'square';
type AvatarStatus = 'online' | 'away' | 'busy' | 'offline';
type AvatarPaletteIndex = 1 | 2 | 3 | 4 | 5 | 6;
interface AvatarOwnProps {
    /** Image URL. Falls back to initials / icon / silhouette if absent or fails. */
    src?: string | null;
    /** Display name - drives initials generation, palette hash, and aria-label. */
    name?: string | null;
    /** Content override - any React node (e.g. <Icon name="globe" />). */
    icon?: ReactNode | null;
    /** 'circle' for people; 'square' for channels / brand pages. Default 'circle'. */
    shape?: AvatarShape;
    /** Size step. Default 'md' (32 px). */
    size?: AvatarSize;
    /** Presence indicator dot at bottom-right. Default null (hidden). */
    status?: AvatarStatus | null;
    /** Override identity slot 1-6 (blue - violet - plum - rose - clay - moss); auto from name hash when null, neutral when anonymous. */
    paletteIndex?: AvatarPaletteIndex | null;
    /** Extra class(es) merged onto the root. */
    className?: string;
    /** Inline styles merged onto the root. */
    style?: CSSProperties;
}
interface AvatarProps extends AvatarOwnProps {
    /** Standard <span> attributes (onClick, title, data-*, ...) forwarded to the root. */
    htmlProps?: Omit<HTMLAttributes<HTMLSpanElement>, keyof AvatarOwnProps> & DataAttributes;
}
declare function Avatar({ src, name, icon, shape, size, status, paletteIndex, className, style, htmlProps, }: AvatarProps): react.JSX.Element;

export { Avatar, type AvatarPaletteIndex, type AvatarProps, type AvatarShape, type AvatarSize, type AvatarStatus };
