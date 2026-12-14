import type { HighlighterCore } from "@shikijs/core";
type AppHighlighter = HighlighterCore;
export type HighlightEngine = "js" | "wasm";
export type AppHighlighterConfig = {
    h: AppHighlighter;
    darkTheme: string;
    lightTheme: string;
};
/**
 * Set the engine returned by `getHighlighter()` calls that don't pass one
 * explicitly. Per-engine caches are unaffected — a later call with an
 * explicit `engine` still receives that engine's highlighter.
 */
export declare function setHighlightEngine(engine: HighlightEngine): void;
/**
 * Return the highlighter for the requested engine. Each engine is built at
 * most once; concurrent callers for the same engine share the in-flight
 * promise. Different engines yield independent highlighter instances.
 */
export declare function getHighlighter(opts?: {
    engine?: HighlightEngine;
}): Promise<AppHighlighterConfig>;
export {};
//# sourceMappingURL=highlighter.d.ts.map