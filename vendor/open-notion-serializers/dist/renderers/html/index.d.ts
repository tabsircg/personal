import type { DocContent } from "../../jsonContent";
import { _renderBlockContent } from "./renderers";
interface BaseRendererOptions {
    className: string;
    Tag: HTMLElement["tagName"];
}
interface ContentRendererOptions extends BaseRendererOptions {
    type: "content";
}
interface DocumentRendererOptions extends BaseRendererOptions {
    type: "document";
    title: string;
    stylesheetUrl: string | null;
    hydrationScriptUrl: string | null;
}
export type DocToHTMLOpt = ContentRendererOptions | DocumentRendererOptions;
/**
 * Renders a {@link DocContent} node into an HTML string.
 *
 * @param doc - The document content to render.
 * @param options - Optional rendering configuration.
 */
export declare function docToHTML(doc: DocContent, options?: Partial<DocToHTMLOpt>): Promise<string>;
export { _renderBlockContent };
//# sourceMappingURL=index.d.ts.map