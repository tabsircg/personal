import type { DocContent } from "../../jsonContent";
interface DocToPDFOptions {
    /** Render task list items as interactive PDF form checkboxes (default: false → static visuals) */
    interactiveCheckboxes?: boolean;
}
export declare const docToPDF: (doc: DocContent, options?: DocToPDFOptions) => Promise<Blob>;
export {};
//# sourceMappingURL=index.d.ts.map