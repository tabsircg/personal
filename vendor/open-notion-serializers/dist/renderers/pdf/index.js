import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Document, Page, View, Text, Image, Link, Font, Checkbox, pdf, } from "@react-pdf/renderer";
import { pdfStyles, MONO_FAMILY, BASE_FONT_SIZE, headingFontSize, tableCellFontSize, ratios, } from "./pdfStyles";
import { CDN } from "../../utils";
import { getHighlighter } from "../../highlighter";
// ── Buffer shim ──────────────────────────────────────────────────────
// `@react-pdf/layout`'s `fetchImage` calls `Buffer.isBuffer(source)`
// without guarding for the browser. The throw is caught (image still
// loads) but the warning is logged via `console.warn(e.message)`.
// A trivial polyfill silences the noise without pulling in `buffer`.
if (typeof globalThis !== "undefined") {
    const g = globalThis;
    if (g.Buffer == null)
        g.Buffer = { isBuffer: () => false };
}
// ── Font registration ────────────────────────────────────────────────
// PDF built-in `Courier` is an AFM bitmap-style font and renders poorly
// in viewers. Register a JetBrains Mono TTF served from jsdelivr's GH
// mirror — pinned for cache stability.
const JBM_BASE = "https://cdn.jsdelivr.net/gh/JetBrains/JetBrainsMono@v2.304/fonts/ttf";
let _monoRegistered = false;
function ensureMonoRegistered() {
    if (_monoRegistered)
        return;
    _monoRegistered = true;
    Font.register({
        family: MONO_FAMILY,
        fonts: [
            { src: `${JBM_BASE}/JetBrainsMono-Regular.ttf` },
            { src: `${JBM_BASE}/JetBrainsMono-Bold.ttf`, fontWeight: "bold" },
            { src: `${JBM_BASE}/JetBrainsMono-Italic.ttf`, fontStyle: "italic" },
            {
                src: `${JBM_BASE}/JetBrainsMono-BoldItalic.ttf`,
                fontWeight: "bold",
                fontStyle: "italic",
            },
        ],
    });
}
// ── Word breaking ────────────────────────────────────────────────────
// React-PDF's textkit has no `word-break: break-all` style; the only
// hook is a global hyphenation callback. We only split tokens longer
// than 30 chars (well above typical English words) so URLs and code
// identifiers wrap inside the page bounds without affecting normal prose.
let _hyphenRegistered = false;
function ensureHyphenationRegistered() {
    if (_hyphenRegistered)
        return;
    _hyphenRegistered = true;
    Font.registerHyphenationCallback((word) => {
        if (word.length <= 30)
            return [word];
        const parts = [];
        for (let i = 0; i < word.length; i += 25) {
            parts.push(word.slice(i, i + 25));
        }
        return parts;
    });
}
// Twemoji fallback for raw unicode emojis inside Text
Font.registerEmojiSource({
    format: "png",
    url: `${CDN.twemoji}/72x72/`,
});
const plainLines = (text) => text.split("\n").map((line) => [{ content: line }]);
function collectCodeBlocks(nodes, out) {
    for (const n of nodes) {
        if (n.type === "codeBlock") {
            out.push(n);
            continue;
        }
        if (n.type === "blockquote" || n.type === "callout") {
            if (n.content)
                collectCodeBlocks(n.content, out);
        }
        else if (n.type === "bulletList" || n.type === "orderedList") {
            for (const item of n.content ?? []) {
                if (item.content)
                    collectCodeBlocks(item.content, out);
            }
        }
        else if (n.type === "taskList") {
            for (const item of n.content ?? []) {
                if (item.content)
                    collectCodeBlocks(item.content, out);
            }
        }
        else if (n.type === "table") {
            for (const row of n.content ?? []) {
                for (const cell of row.content ?? []) {
                    if (cell.content)
                        collectCodeBlocks(cell.content, out);
                }
            }
        }
    }
}
async function tokenizeCodeBlocks(doc) {
    const map = new Map();
    const codeBlocks = [];
    collectCodeBlocks(doc.content, codeBlocks);
    if (codeBlocks.length === 0)
        return map;
    const cfg = await getHighlighter().catch(() => null);
    if (!cfg) {
        // Fallback: render every block as plain lines so wrapping still works.
        for (const cb of codeBlocks) {
            const text = (cb.content ?? []).map((t) => t.text).join("");
            map.set(cb, plainLines(text));
        }
        return map;
    }
    const loaded = cfg.h.getLoadedLanguages();
    for (const cb of codeBlocks) {
        const lang = cb.attrs.language || "plaintext";
        const text = (cb.content ?? []).map((t) => t.text).join("");
        if (!text) {
            map.set(cb, [[]]);
            continue;
        }
        if (lang === "plaintext" || !loaded.includes(lang)) {
            map.set(cb, plainLines(text));
            continue;
        }
        try {
            const result = cfg.h.codeToTokens(text, {
                lang,
                theme: cfg.lightTheme,
            });
            map.set(cb, result.tokens);
        }
        catch {
            map.set(cb, plainLines(text));
        }
    }
    return map;
}
// shiki FontStyle bitfield: 1=italic, 2=bold, 4=underline, 8=strikethrough
function fontStyleToCss(bits) {
    if (!bits)
        return undefined;
    const s = {};
    if (bits & 1)
        s.fontStyle = "italic";
    if (bits & 2)
        s.fontWeight = "bold";
    if (bits & 4)
        s.textDecoration = "underline";
    if (bits & 8) {
        s.textDecoration =
            s.textDecoration === "underline" ? "underline line-through" : "line-through";
    }
    return s;
}
// ── Marks → style array ──────────────────────────────────────────────
const marksToStyle = (marks) => {
    if (!marks?.length)
        return undefined;
    const styles = [];
    for (const m of marks) {
        switch (m.type) {
            case "bold":
                styles.push(pdfStyles.bold);
                break;
            case "italic":
                styles.push(pdfStyles.italic);
                break;
            case "strike":
                styles.push(pdfStyles.strike);
                break;
            case "underline":
                styles.push(pdfStyles.underline);
                break;
            case "code":
                styles.push(pdfStyles.inlineCode);
                break;
            case "textStyle": {
                const a = m.attrs;
                if (a?.color)
                    styles.push({ color: a.color });
                if (a?.fontFamily)
                    styles.push({ fontFamily: a.fontFamily });
                if (a?.fontSize)
                    styles.push({ fontSize: parseInt(a.fontSize, 10) });
                break;
            }
        }
    }
    return styles;
};
// EmojiNode `hexId` is a hyphen-joined sequence of codepoints
// (e.g. "1F600", "1F468-200D-1F4BB"). Convert to the actual unicode
// string so `Font.registerEmojiSource` can match and substitute it.
const hexIdToUnicode = (hexId) => hexId
    .split("-")
    .map((cp) => String.fromCodePoint(parseInt(cp, 16)))
    .join("");
// ── Inline ───────────────────────────────────────────────────────────
// `fs` is the *effective* font size of the surrounding text — used to
// size emoji to 1.2× the parent font (matches doc.css `1.2em`). Each
// block that changes fontSize (headings, table cells, captions, etc.)
// passes its own value down.
const renderInline = (node, key, fs) => {
    switch (node.type) {
        case "text": {
            const linkMark = node.marks?.find((m) => m.type === "link");
            const style = marksToStyle(node.marks?.filter((m) => m.type !== "link"));
            if (linkMark) {
                return (_jsx(Link, { src: linkMark.attrs.href, style: [pdfStyles.link, ...(style ?? [])], children: node.text }, key));
            }
            return (_jsx(Text, { style: style, children: node.text }, key));
        }
        case "hardBreak":
            return _jsx(Text, { children: "\n" }, key);
        case "emoji": {
            // Render the actual unicode char inside a Text and let
            // `Font.registerEmojiSource` substitute it. That path sets
            // `yOffset ≈ 0.1 × size` so the image is vertically centered on
            // the text — the bare `<Image>` path leaves yOffset=0 (bottom on
            // baseline). Bumping fontSize controls the rendered emoji size.
            const size = fs * ratios.emoji;
            return (_jsx(Text, { style: { fontSize: size }, children: hexIdToUnicode(node.attrs.hexId) }, key));
        }
    }
};
const renderInlines = (nodes, fs) => nodes?.map((n, i) => renderInline(n, i, fs));
// ── Code block ───────────────────────────────────────────────────────
const renderCodeBlock = (node, key, isFirst, codeMap) => {
    const lines = codeMap.get(node) ??
        plainLines((node.content ?? []).map((t) => t.text).join(""));
    return (_jsx(View, { style: [pdfStyles.codeBlock, isFirst ? pdfStyles.firstBlock : {}], children: lines.map((line, i) => (_jsx(Text, { style: pdfStyles.codeLine, children: line.length === 0
                ? " "
                : line.map((tok, j) => {
                    const styleParts = [];
                    if (tok.color)
                        styleParts.push({ color: tok.color });
                    const fs = fontStyleToCss(tok.fontStyle);
                    if (fs)
                        styleParts.push(fs);
                    return (_jsx(Text, { style: styleParts, children: tok.content }, j));
                }) }, i))) }, key));
};
// ── Blocks ───────────────────────────────────────────────────────────
// `fs` is the *effective* font size for inline content in this block.
// Body blocks (paragraph, blockquote, callout body, list items, etc.)
// inherit it; headings and table cells override with their own size so
// inline emoji scales correctly inside them.
const renderBlock = (node, key, isFirst, opts, codeMap, fs = BASE_FONT_SIZE) => {
    switch (node.type) {
        case "paragraph":
            return (_jsx(Text, { style: [pdfStyles.paragraph, isFirst ? pdfStyles.firstBlock : {}], children: renderInlines(node.content, fs) }, key));
        case "heading": {
            const level = `h${node.attrs.level}`;
            const headingFs = headingFontSize(node.attrs.level);
            return (_jsx(Text, { style: [pdfStyles[level], isFirst ? pdfStyles.firstBlock : {}], children: renderInlines(node.content, headingFs) }, key));
        }
        case "blockquote":
            return (_jsx(View, { style: pdfStyles.blockquote, children: node.content?.map((c, i) => renderBlock(c, i, false, opts, codeMap, fs)) }, key));
        case "codeBlock":
            return renderCodeBlock(node, key, isFirst, codeMap);
        case "horizontalRule":
            return _jsx(View, { style: pdfStyles.hr }, key);
        case "image": {
            if (!node.attrs.src)
                return null;
            const align = node.attrs.align;
            const alignStyle = align === "left"
                ? pdfStyles.imageLeft
                : align === "right"
                    ? pdfStyles.imageRight
                    : align === "full"
                        ? pdfStyles.imageFull
                        : pdfStyles.imageCenter;
            return (_jsxs(View, { style: pdfStyles.figure, wrap: false, children: [_jsx(Image, { src: node.attrs.src, style: [pdfStyles.image, alignStyle] }), node.attrs.caption && (_jsx(Text, { style: pdfStyles.caption, children: node.attrs.caption }))] }, key));
        }
        case "callout": {
            return (_jsxs(View, { style: pdfStyles.callout, children: [_jsx(Image, { src: `${CDN.twemoji}/72x72/${node.attrs.hexId}.png`, style: pdfStyles.calloutIcon }), _jsx(View, { style: pdfStyles.calloutBody, children: node.content?.map((c, i) => renderBlock(c, i, true, opts, codeMap, fs)) })] }, key));
        }
        case "bulletList":
            return renderList(node.content ?? [], false, 1, key, opts, codeMap, fs);
        case "orderedList":
            return renderList(node.content ?? [], true, node.attrs.start, key, opts, codeMap, fs);
        case "taskList":
            return (_jsx(View, { style: pdfStyles.list, children: node.content?.map((item, i) => renderTaskItem(item, i, opts, codeMap, fs)) }, key));
        case "table":
            return renderTable(node.content ?? [], key, opts, codeMap);
    }
};
// ── Lists ────────────────────────────────────────────────────────────
const renderList = (items, ordered, start, key, opts, codeMap, fs) => (_jsx(View, { style: pdfStyles.list, children: items.map((item, i) => (_jsxs(View, { style: pdfStyles.listItem, children: [_jsx(Text, { style: pdfStyles.listMarker, children: ordered ? `${start + i}.` : "•" }), _jsx(View, { style: pdfStyles.listContent, children: item.content?.map((c, j) => renderBlock(c, j, true, opts, codeMap, fs)) })] }, i))) }, key));
const renderTaskItem = (item, key, opts, codeMap, fs) => (_jsxs(View, { style: pdfStyles.taskItem, children: [opts.interactiveCheckboxes ? (_jsx(Checkbox, { defaultValue: item.attrs.checked ? 1 : 0, readOnly: true, style: pdfStyles.checkbox })) : (_jsx(View, { style: [
                pdfStyles.checkbox,
                item.attrs.checked ? pdfStyles.checkboxChecked : {},
            ], children: item.attrs.checked && _jsx(Text, { style: pdfStyles.checkmark, children: "\u2713" }) })), _jsx(View, { style: pdfStyles.taskContent, children: item.content?.map((c, i) => renderBlock(c, i, true, opts, codeMap, fs)) })] }, key));
// ── Table ────────────────────────────────────────────────────────────
const renderTable = (rows, key, opts, codeMap) => (_jsx(View, { style: pdfStyles.table, children: rows.map((row, i) => {
        const isLastRow = i === rows.length - 1;
        const cells = row.content ?? [];
        const isHeaderRow = cells.every((c) => c.type === "tableHeader");
        return (_jsx(View, { wrap: false, style: [pdfStyles.tableRow, isLastRow ? pdfStyles.tableRowLast : {}], children: cells.map((cell, j) => renderTableCell(cell, j, j === cells.length - 1, isHeaderRow, opts, codeMap)) }, i));
    }) }, key));
const renderTableCell = (cell, key, isLast, isHeaderRow, opts, codeMap) => (_jsx(View, { style: [
        pdfStyles.tableCell,
        isLast ? pdfStyles.tableCellLast : {},
        isHeaderRow || cell.type === "tableHeader" ? pdfStyles.tableHeader : {},
    ], children: cell.content?.map((c, i) => renderBlock(c, i, true, opts, codeMap, tableCellFontSize)) }, key));
// ── Public API ───────────────────────────────────────────────────────
const DocComponent = ({ doc, opts, codeMap, }) => (_jsx(Document, { children: _jsx(Page, { size: "A4", style: pdfStyles.page, wrap: true, children: doc.content.map((block, i) => renderBlock(block, i, i === 0, opts, codeMap)) }) }));
export const docToPDF = async (doc, options = {}) => {
    ensureMonoRegistered();
    ensureHyphenationRegistered();
    const codeMap = await tokenizeCodeBlocks(doc);
    return pdf(_jsx(DocComponent, { doc: doc, opts: options, codeMap: codeMap })).toBlob();
};
//# sourceMappingURL=index.js.map