import { jsx as _jsx } from "react/jsx-runtime";
import { _renderBlockContent } from "./html";
export async function DocRenderer({ doc, className, as: Tag = "div", }) {
    const inner = await _renderBlockContent(doc.content);
    return (_jsx(Tag, { className: `${className ?? ""} open-notion-doc`, dangerouslySetInnerHTML: { __html: inner } }));
}
//# sourceMappingURL=react.js.map