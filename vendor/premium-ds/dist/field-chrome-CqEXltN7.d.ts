import { ReactNode } from 'react';

interface FieldMessagingProps {
    /** Field id, ties the label to the control. */
    id?: string;
    /** Label text (sentence case). */
    label?: ReactNode;
    /** Show a danger `*` after the label. */
    required?: boolean;
    /** Show a muted "(optional)" after the label. */
    optional?: boolean;
    /** Neutral helper text - shown when there's no validation message. */
    helper?: ReactNode;
    /** Error message - sets the error state (border + icon + colour). Wins over warning/success/helper. */
    error?: ReactNode;
    /** Warning message - amber state. Loses to `error`; wins over `success`/`helper`. */
    warning?: ReactNode;
    /** Success message - green state. Loses to `error`/`warning`; wins over `helper`. */
    success?: ReactNode;
}

export type { FieldMessagingProps as F };
