import * as react from 'react';
import { ReactNode, CSSProperties, HTMLAttributes } from 'react';
import { D as DisableableAnimation } from './timing-DqW5OPvI.js';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';
import './motion-scale-Canq4stZ.js';

type AlertTone = 'info' | 'success' | 'warning' | 'danger';
interface AlertAction {
    /** Sentence-case label, e.g. "Update billing". */
    label: string;
    onClick?: () => void;
}
interface AlertOwnProps {
    /** Status of the message; info/success are polite, warning/danger assertive. Default 'info'. */
    tone?: AlertTone;
    /** The message - sentence case, ideally one line. */
    title: ReactNode;
    /** Optional description; stays neutral - tone marks the message, not the prose. */
    children?: ReactNode;
    /** One action max, rendered as the system secondary small button. */
    action?: AlertAction;
    /** Renders the always-visible close button. Uncontrolled unless `open` is given. */
    dismissible?: boolean;
    /** Fires on dismiss. With `open` set, the parent owns hiding the alert. */
    onDismiss?: () => void;
    /** Controlled visibility; omit for uncontrolled. Exit eases shut (height collapse). */
    open?: boolean;
    /** App-level strip: square corners, hairline below only. Paint modifier. */
    banner?: boolean;
    /** Override the tone glyph; pass null to render no glyph. */
    icon?: ReactNode | null;
    /** Extra class(es) merged onto the alert. */
    className?: string;
    /** Inline styles merged onto the alert. */
    style?: CSSProperties;
    /** Enter/exit timing - motion tokens only, or `null` to disable (the height collapse snaps).
     *  @default height 'slow'/'entrance'; opacity in 'base'/'entrance', out 'fast'/'exit' */
    animation?: DisableableAnimation;
}
interface AlertProps extends AlertOwnProps {
    /** Standard <div> attributes (aria-*, data-*, ...) forwarded to the alert. */
    htmlProps?: Omit<HTMLAttributes<HTMLDivElement>, keyof AlertOwnProps> & DataAttributes;
}
declare function Alert({ tone, title, children, action, dismissible, onDismiss, open, banner, icon, className, style, htmlProps, animation, }: AlertProps): react.JSX.Element;

export { Alert, type AlertAction, type AlertProps, type AlertTone };
