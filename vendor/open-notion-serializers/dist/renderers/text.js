// ── Text helpers ──────────────────────────────────────────────────────
function hexIdToUnicode(hexId) {
    return hexId
        .split("-")
        .map((cp) => String.fromCodePoint(parseInt(cp, 16)))
        .join("");
}
// ── Inline rendering ──────────────────────────────────────────────────
function renderInline(node) {
    switch (node.type) {
        case "text":
            return node.text;
        case "hardBreak":
            return "\n";
        case "emoji":
            return hexIdToUnicode(node.attrs.hexId);
    }
}
function renderInlineContent(nodes) {
    return (nodes ?? []).map(renderInline).join("");
}
// ── Block renderers ───────────────────────────────────────────────────
function renderParagraph(node) {
    return renderInlineContent(node.content);
}
function renderHeading(node) {
    return renderInlineContent(node.content);
}
function renderBlockquote(node) {
    return renderBlockContent(node.content);
}
function renderCodeBlock(node) {
    return (node.content ?? []).map((t) => t.text).join("");
}
function renderImage(node) {
    // No inherent text — fall back to the caption when present, otherwise a
    // blank line so the image's position in the document is preserved.
    return node.attrs.caption ?? "\n";
}
function renderCallout(node) {
    const emoji = hexIdToUnicode(node.attrs.emoji);
    const inner = renderBlockContent(node.content);
    return inner ? `${emoji} ${inner}` : emoji;
}
// ── Lists ─────────────────────────────────────────────────────────────
function renderBulletList(node) {
    return (node.content ?? [])
        .map((item) => renderBlockContent(item.content))
        .join("\n");
}
function renderOrderedList(node) {
    return (node.content ?? [])
        .map((item) => renderBlockContent(item.content))
        .join("\n");
}
function renderTaskList(node) {
    return (node.content ?? [])
        .map((item) => renderBlockContent(item.content))
        .join("\n");
}
// ── Tables ────────────────────────────────────────────────────────────
function renderTableCell(cell) {
    return renderBlockContent(cell.content).replace(/\s+/g, " ").trim();
}
function renderTable(node) {
    return (node.content ?? [])
        .map((row) => (row.content ?? []).map(renderTableCell).join("\t"))
        .join("\n");
}
// ── Dispatcher ────────────────────────────────────────────────────────
function renderBlock(node) {
    switch (node.type) {
        case "paragraph":
            return renderParagraph(node);
        case "heading":
            return renderHeading(node);
        case "blockquote":
            return renderBlockquote(node);
        case "codeBlock":
            return renderCodeBlock(node);
        case "horizontalRule":
            return "\n";
        case "image":
            return renderImage(node);
        case "callout":
            return renderCallout(node);
        case "bulletList":
            return renderBulletList(node);
        case "orderedList":
            return renderOrderedList(node);
        case "taskList":
            return renderTaskList(node);
        case "table":
            return renderTable(node);
    }
}
function renderBlockContent(nodes) {
    return (nodes ?? []).map(renderBlock).join("\n\n");
}
// ── Entry ─────────────────────────────────────────────────────────────
export async function docToText(doc) {
    return doc.content.map(renderBlock).join("\n\n") + "\n";
}
//# sourceMappingURL=text.js.map