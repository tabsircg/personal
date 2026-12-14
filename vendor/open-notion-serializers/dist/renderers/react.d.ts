import type { JSX } from "react";
import type { DocContent } from "../jsonContent";
export declare function DocRenderer({ doc, className, as: Tag, }: {
    doc: DocContent;
    className?: string;
    as?: keyof JSX.IntrinsicElements;
}): Promise<import("react/jsx-runtime").JSX.Element>;
//# sourceMappingURL=react.d.ts.map