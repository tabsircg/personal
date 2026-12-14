/** Family name we register a TTF mono font under (see index.tsx). */
export declare const MONO_FAMILY = "OpenNotionMono";
/**
 * Base font size in points. Everything that should scale with reading
 * size (headings, code, emoji, table cells, captions…) is derived from
 * this. Bumping this rescales typography but leaves spacing alone.
 */
export declare const BASE_FONT_SIZE = 12;
/**
 * Type ratios — mirror doc.css `em`/`rem` values. Heading ratios are
 * deliberately a bit smaller than their CSS twins because PDF renders
 * at print scale where a `2.4×` heading feels heavier than on screen.
 */
export declare const ratios: {
    readonly heading: {
        readonly 2: 1.85;
        readonly 3: 1.42;
        readonly 4: 1.15;
    };
    readonly emoji: 1.2;
    readonly calloutEmoji: 1.2;
    readonly inlineCode: 0.875;
    readonly code: 0.875;
    readonly caption: 0.85;
    readonly tableCell: 0.92;
};
/** PDF font size for a heading at the given JSON level. */
export declare const headingFontSize: (level: 2 | 3 | 4) => number;
export declare const codeFontSize: number;
export declare const inlineCodeFontSize: number;
export declare const captionFontSize: number;
export declare const tableCellFontSize: number;
export declare const calloutEmojiSize: number;
export declare const tokens: {
    readonly text: "#0d1117";
    readonly textMuted: "#5b6573";
    readonly textFaint: "#8e96a3";
    readonly bg: "#ffffff";
    readonly bgSubtle: "#f6f8fa";
    readonly bgCode: "#f6f8fa";
    readonly bgCallout: "#eef1ff";
    readonly border: "#d7dbe1";
    readonly borderStrong: "#b6bcc4";
    readonly accent: "#4f62ef";
    readonly fontSans: "Helvetica";
    readonly fontMono: "OpenNotionMono";
    readonly fontSize: 12;
    readonly leading: 1.65;
    readonly blockGap: number;
    readonly blockGapLg: number;
};
export declare const pdfStyles: {
    page: {
        paddingTop: number;
        paddingBottom: number;
        paddingHorizontal: number;
        fontFamily: "Helvetica";
        fontSize: 12;
        color: "#0d1117";
        lineHeight: 1.65;
        backgroundColor: "#ffffff";
    };
    h2: {
        fontSize: number;
        fontWeight: string;
        marginTop: number;
        marginBottom: number;
        letterSpacing: number;
        lineHeight: number;
    };
    h3: {
        fontSize: number;
        fontWeight: string;
        marginTop: number;
        marginBottom: number;
        letterSpacing: number;
        lineHeight: number;
    };
    h4: {
        fontSize: number;
        fontWeight: string;
        marginTop: number;
        marginBottom: number;
        lineHeight: number;
    };
    firstBlock: {
        marginTop: number;
    };
    paragraph: {
        marginTop: number;
    };
    bold: {
        fontWeight: string;
    };
    italic: {
        fontStyle: "italic";
    };
    strike: {
        textDecoration: "line-through";
    };
    underline: {
        textDecoration: "underline";
    };
    link: {
        color: "#4f62ef";
        textDecoration: "underline";
    };
    inlineCode: {
        fontFamily: "OpenNotionMono";
        fontSize: number;
        backgroundColor: "#f6f8fa";
        color: "#0d1117";
    };
    codeBlock: {
        marginTop: number;
        paddingVertical: number;
        paddingHorizontal: number;
        backgroundColor: "#f6f8fa";
        borderWidth: number;
        borderColor: "#d7dbe1";
        borderRadius: number;
        fontFamily: "OpenNotionMono";
        fontSize: number;
        lineHeight: number;
    };
    codeLine: {
        fontFamily: "OpenNotionMono";
        fontSize: number;
        lineHeight: number;
        color: "#0d1117";
    };
    blockquote: {
        marginTop: number;
        paddingLeft: number;
        paddingVertical: number;
        borderLeftWidth: number;
        borderLeftColor: "#b6bcc4";
        color: "#5b6573";
    };
    hr: {
        marginVertical: number;
        height: number;
        backgroundColor: "#d7dbe1";
    };
    figure: {
        marginTop: number;
        alignItems: "center";
    };
    image: {
        width: string;
        borderRadius: number;
        objectFit: string;
    };
    imageLeft: {
        alignSelf: "flex-start";
        width: string;
    };
    imageRight: {
        alignSelf: "flex-end";
        width: string;
    };
    imageCenter: {
        alignSelf: "center";
        width: string;
    };
    imageFull: {
        width: string;
    };
    caption: {
        marginTop: number;
        fontSize: number;
        color: "#5b6573";
        textAlign: "center";
    };
    callout: {
        flexDirection: "row";
        gap: number;
        alignItems: "flex-start";
        padding: number;
        marginTop: number;
        backgroundColor: "#eef1ff";
        borderWidth: number;
        borderColor: "#d7dbe1";
        borderRadius: number;
    };
    calloutIcon: {
        width: number;
        height: number;
        flexShrink: number;
        marginTop: number;
    };
    calloutBody: {
        flex: number;
    };
    list: {
        marginTop: number;
        paddingLeft: number;
    };
    nestedList: {
        marginTop: number;
        marginLeft: number;
    };
    listItem: {
        flexDirection: "row";
        marginBottom: number;
    };
    listMarker: {
        width: number;
        color: "#0d1117";
    };
    listContent: {
        flex: number;
    };
    taskItem: {
        flexDirection: "row";
        alignItems: "flex-start";
        gap: number;
        marginBottom: number;
    };
    checkbox: {
        width: number;
        height: number;
        marginTop: number;
        borderWidth: number;
        borderColor: "#b6bcc4";
        borderRadius: number;
        backgroundColor: "#ffffff";
    };
    checkboxChecked: {
        backgroundColor: "#4f62ef";
        borderColor: "#4f62ef";
    };
    checkmark: {
        color: string;
        fontSize: number;
        textAlign: "center";
        lineHeight: number;
        fontWeight: string;
    };
    taskContent: {
        flex: number;
    };
    table: {
        marginTop: number;
        borderWidth: number;
        borderColor: "#d7dbe1";
        borderRadius: number;
        overflow: "hidden";
    };
    tableRow: {
        flexDirection: "row";
        borderBottomWidth: number;
        borderBottomColor: "#d7dbe1";
    };
    tableRowLast: {
        borderBottomWidth: number;
    };
    tableCell: {
        flex: number;
        padding: number;
        fontSize: number;
        borderRightWidth: number;
        borderRightColor: "#d7dbe1";
    };
    tableCellLast: {
        borderRightWidth: number;
    };
    tableHeader: {
        backgroundColor: "#f6f8fa";
        fontWeight: string;
    };
};
//# sourceMappingURL=pdfStyles.d.ts.map