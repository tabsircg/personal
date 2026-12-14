import * as react from 'react';
import { ReactNode, CSSProperties, HTMLAttributes } from 'react';
import { D as DisableableAnimation } from './timing-DqW5OPvI.js';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';
import './motion-scale-Canq4stZ.js';

interface TagOwnProps {
    /** Tag content; a string label also seeds the default remove-button `aria-label`. */
    children: ReactNode;
    /** Your own icon node, sized small and tinted to the tag's text. */
    icon?: ReactNode | null;
    /** Presence adds the remove button; called on click - remove the item yourself. */
    onRemove?: (() => void) | null;
    /** Accessible label for the remove button. Defaults to "Remove {label}" for string labels. */
    removeLabel?: string;
    /** 'md' = 28px (default) - 'sm' = 24px for dense rows. */
    size?: 'md' | 'sm';
    /** Set `data-disabled` on the tag and disable its remove button. @default false */
    disabled?: boolean;
    /** Extra class(es) merged onto the root element. */
    className?: string;
    /** Inline styles merged onto the root element. */
    style?: CSSProperties;
}
/** Tag - the removable, editable label (stateless; the parent owns the list). */
interface TagProps extends TagOwnProps {
    /** Standard <span> attributes forwarded to the tag root. */
    htmlProps?: Omit<HTMLAttributes<HTMLSpanElement>, keyof TagOwnProps> & DataAttributes;
}
interface TagGroupOwnProps {
    /** Accessible name for the group (role="group"). */
    label?: string;
    /** The `Tag`s; wrapped in `AnimatePresence` so adds/removes animate. */
    children?: ReactNode;
    /** Extra class(es) merged onto the group wrapper. */
    className?: string;
    /** Inline styles merged onto the group wrapper. */
    style?: CSSProperties;
    /** Add/remove/reflow timing for the member tags - motion tokens only, or `null` to disable. */
    animation?: DisableableAnimation;
}
/** TagGroup - wrapping flex row + removal/insertion choreography. */
interface TagGroupProps extends TagGroupOwnProps {
    /** Standard <div> attributes forwarded to the group wrapper. */
    htmlProps?: Omit<HTMLAttributes<HTMLDivElement>, keyof TagGroupOwnProps> & DataAttributes;
}
declare function Tag({ children, icon, onRemove, removeLabel, size, disabled, className, style, htmlProps, }: TagProps): react.JSX.Element;
declare function TagGroup({ label, className, style, children, htmlProps, animation }: TagGroupProps): react.JSX.Element;

export { Tag, TagGroup, type TagGroupProps, type TagProps };
