/**
 * `data-*` names and `data-type` values emitted by `docToHTML` / `_renderBlockContent`.
 * Keep in sync with `script.ts` (code-block copy hydration).
 */
export declare const DATA_TYPE = "data-type";
export declare const DA: {
    readonly type: {
        readonly emoji: "emoji";
        readonly codeBlock: "codeBlock";
        readonly callout: "callout";
        readonly taskList: "taskList";
        readonly tableContainer: "tableContainer";
    };
    readonly codeBlock: {
        readonly header: "data-code-block-header";
        readonly language: "data-code-block-language";
        readonly copy: "data-copy-button";
        readonly copyText: "data-copy-text";
        readonly copyIcon: "data-copy-icon";
        readonly checkIcon: "data-check-icon";
        readonly copyIconImg: "data-copy-icon-img";
        readonly copyLabel: "data-copy-label";
        readonly lang: "data-language";
        readonly copied: "data-copied";
    };
};
//# sourceMappingURL=dataAttr.d.ts.map