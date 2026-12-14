import type { AnyMark, BlockAttrs, InlineNode } from "../../jsonContent";
export declare function escapeText(s: string): string;
export declare function escapeAttr(s: string): string;
export declare function attr(name: string, value: string | number | undefined | null): string;
export declare function styleAttr(css: string | undefined): string;
export declare function dataAttrFlag(name: string): string;
export declare function blockAttrsToStyle(attrs?: BlockAttrs): string | undefined;
export declare function wrapMark(content: string, mark: AnyMark): string;
export declare function applyMarks(content: string, marks: AnyMark[] | undefined): string;
export declare function renderInline(node: InlineNode): string;
export declare function renderInlineContent(nodes?: InlineNode[]): string;
//# sourceMappingURL=_internal.d.ts.map