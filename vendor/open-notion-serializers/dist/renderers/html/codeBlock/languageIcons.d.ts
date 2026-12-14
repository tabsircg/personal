declare const languageIconPaths: {
    readonly plaintext: "markdown/markdown-original";
    readonly javascript: "javascript/javascript-original";
    readonly typescript: "typescript/typescript-original";
    readonly python: "python/python-original";
    readonly html: "html5/html5-original";
    readonly css: "css3/css3-original";
    readonly json: "json/json-original";
    readonly bash: "bash/bash-original";
    readonly sql: "mysql/mysql-original";
    readonly go: "go/go-original-wordmark";
    readonly rust: "rust/rust-original";
    readonly yaml: "yaml/yaml-original";
    readonly markdown: "markdown/markdown-original";
    readonly dockerfile: "docker/docker-original";
};
type Language = keyof typeof languageIconPaths;
export declare const languageIconUrls: Record<Language, string>;
export declare function getLanguageIconUrl(lang: string): string;
export {};
//# sourceMappingURL=languageIcons.d.ts.map