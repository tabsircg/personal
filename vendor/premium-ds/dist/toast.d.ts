import { HTMLAttributes, ReactElement } from 'react';
import { ToasterConfig } from './toast-store.js';
export { toast } from './toast-store.js';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';

interface ToasterProps extends Partial<ToasterConfig> {
    /** Standard <ol> attributes (className, style, data-*, ...) forwarded to the toast viewport. */
    htmlProps?: HTMLAttributes<HTMLOListElement> & DataAttributes;
}
declare function Toaster({ htmlProps, ...props }: ToasterProps): ReactElement;

export { Toaster, type ToasterProps };
