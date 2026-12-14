import * as react from 'react';
import { ReactNode, CSSProperties, HTMLAttributes } from 'react';
import { D as DisableableAnimation } from './timing-DqW5OPvI.js';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';
import './motion-scale-Canq4stZ.js';

/** One tab in the row. */
interface TabItem {
    /** Stable identity - also used in the tab/panel id pair. */
    value: string;
    /** Visible tab text. */
    label: ReactNode;
    /** Leading icon - your own node. */
    icon?: ReactNode;
    /** Rendered mono + tabular. Pass a number or a preformatted string. */
    count?: number | string;
    /** Dims the tab, blocks selection, and skips it during arrow-key travel. */
    disabled?: boolean;
}
interface TabsOwnProps {
    /** The tab row, in order. @default [] */
    items: TabItem[];
    /** Controlled - the value of the active tab (null/undefined hides the ink). */
    value: string | null | undefined;
    /**
     * Fires on click and on arrow-key travel (automatic activation).
     * `dir` is the direction of travel (+1 right / -1 left) - hand it to
     * TabPanel so content enters from the side the user moved toward.
     */
    onChange?: (value: string, dir: 1 | -1) => void;
    /**
     * Shared id prefix wiring tab and panel aria. Give Tabs and its TabPanel the
     * same `name`; omit it when the tabs have no managed panel.
     */
    name?: string;
    /** aria-label for the tablist (e.g. "Section views"). */
    label?: string;
    /** Extra class(es) merged onto the root. */
    className?: string;
    /** Inline styles merged onto the root. */
    style?: CSSProperties;
}
interface TabsProps extends TabsOwnProps {
    /** Standard <div> attributes (data-*, aria-*, ...) forwarded to the root. */
    htmlProps?: Omit<HTMLAttributes<HTMLDivElement>, keyof TabsOwnProps> & DataAttributes;
}
declare function Tabs({ items, value, onChange, name, label, className, style, htmlProps }: TabsProps): react.JSX.Element;
interface TabPanelOwnProps {
    /** The active tab's value - changing it cuts to the new content. */
    tab: string;
    /** Same `name` as the paired Tabs - wires role/id/aria-labelledby. */
    name?: string;
    /** Direction of travel from Tabs' onChange; 0 = plain fade. */
    dir?: -1 | 0 | 1;
    /** Panel content - only this inner node animates in on `tab` change; the root chrome stays static. */
    children?: ReactNode;
    /** Entrance timing for the inner content - motion tokens only, or `null` to disable.
     *  @default duration 'base' + ease 'entrance' */
    animation?: DisableableAnimation;
    /** Extra class(es) merged onto the root. */
    className?: string;
    /** Inline styles merged onto the root. */
    style?: CSSProperties;
}
interface TabPanelProps extends TabPanelOwnProps {
    /** Standard <div> attributes (data-*, aria-*, ...) forwarded to the root. */
    htmlProps?: Omit<HTMLAttributes<HTMLDivElement>, keyof TabPanelOwnProps> & DataAttributes;
}
declare function TabPanel({ tab, name, dir, className, style, children, animation, htmlProps }: TabPanelProps): react.JSX.Element;

export { type TabItem, TabPanel, type TabPanelProps, Tabs, type TabsProps };
