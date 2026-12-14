import * as react from 'react';
import { ComponentType } from 'react';
import * as react_jsx_runtime from 'react/jsx-runtime';
import { Range, ChainedCommands, Extensions, NodeConfig, Editor as Editor$1, Node as Node$1 } from '@tiptap/core';
import { Schema, Node } from '@tiptap/pm/model';
import { LucideIcon } from 'lucide-react';
import { Editor, NodeViewProps } from '@tiptap/react';
import { AnyEditorNode, MarkDefs, BlockAttrs, DocContent, HighlightEngine } from '@open-notion/serializers';
export * from '@open-notion/serializers';
import { DocToHTMLOpt } from '@open-notion/serializers/html';

type NodeName = AnyEditorNode["type"];
type MarkName = keyof MarkDefs;
type EntityName = NodeName | MarkName;
type NodeAttrs = {
    [T in AnyEditorNode as T["type"]]: T extends {
        attrs?: infer A;
    } ? NonNullable<A> : Record<string, never>;
};
type MarkAttrs = {
    [T in keyof MarkDefs]: MarkDefs[T] extends {
        attrs?: infer A;
    } ? NonNullable<A> : Record<string, never>;
};
type AttrsFor<T extends EntityName> = T extends keyof NodeAttrs ? NodeAttrs[T] : T extends keyof MarkAttrs ? MarkAttrs[T] : never;
type TypedEditor = Omit<Editor, "isActive" | "getAttributes" | "getJSON" | "getHTML" | "getMarkdown" | "getText"> & {
    isActive<T extends EntityName>(name: T, attrs?: Partial<AttrsFor<T>>): boolean;
    isActive(attrs: Partial<BlockAttrs>): boolean;
    getAttributes<T extends EntityName>(name: T): AttrsFor<T>;
    getJSON(): DocContent;
    getHTML: (params?: DocToHTMLOpt) => Promise<string>;
    getMarkdown: () => Promise<string>;
    getPDF: () => Promise<Blob>;
    getText: () => Promise<string>;
};
type TypedNodeViewProps<T extends NodeName> = Omit<NodeViewProps, "node" | "updateAttributes"> & {
    node: Omit<NodeViewProps["node"], "attrs"> & {
        attrs: NodeAttrs[T];
    };
    updateAttributes: (attrs: Partial<NodeAttrs[T]>) => void;
};

interface SlashItem {
    id: string;
    title: string;
    description?: string;
    /**
     * Extra search terms — synonyms, abbreviations, related domain words.
     * Weighted highest in fuzzy matching so e.g. `aliases: ["Horizontal Rule"]`
     * makes a "Divider" item match `/horizontal`. Title is searched too at a
     * lower weight; description at lowest.
     */
    aliases?: string[];
    icon: LucideIcon;
    group: string;
    action: (editor: TypedEditor, range: Range) => void;
}
interface TurnIntoItem {
    id: string;
    label: string;
    icon: LucideIcon;
    isActive: (editor: TypedEditor) => boolean;
    applyChain: (chain: ChainedCommands) => ChainedCommands;
    buildNode: (schema: Schema) => Node;
}
/**
 * Returns a URL for an emoji image.
 *
 * `source` describes *where* the emoji is being rendered — consumers can vary
 * provider, size, or format per context. It's metadata: callers may ignore it.
 *
 * - `"inline"`       — inline within editor text (small)
 * - `"picker-grid"`  — main grid in the picker popover (medium)
 * - `"category-bar"` — category tab icons (small, often animated)
 * - `"callout-icon"` — callout block leading icon (medium)
 */
type GetEmojiUrl = (hexId: string, source: "inline" | "picker-grid" | "category-bar" | "callout-icon") => string;
type PlaceholderConfig = string | ((node: Node) => string);

type ExtensionsResolver = (defaults: Extensions) => Extensions;
type SlashItemsResolver = (defaults: SlashItem[]) => SlashItem[];
type TurnIntoItemsResolver = (defaults: TurnIntoItem[]) => TurnIntoItem[];
interface OpenNotionOptions {
    /** Initial document content (JSON). Only applied on mount. */
    content: DocContent;
    /** Called whenever the document changes. */
    onChange: (json: DocContent) => void;
    /** Called once when the editor is ready. */
    onReady: (editor: TypedEditor) => void;
    /** Called when the selection changes. */
    onSelectionChange: (editor: TypedEditor) => void;
    /**
     * Enable localStorage persistence. Pass a string to use as the key prefix.
     * Leave undefined (default) for no persistence.
     */
    storageKey: string;
    /** URL of the emoji data JSON. Defaults to "/emojis.json". */
    emojiDataUrl: string;
    /** Override how emoji image URLs are generated. */
    getEmojiUrl: GetEmojiUrl;
    /** Whether the editor is editable. Default: true. */
    editable: boolean;
    /** Whether to autofocus the editor on mount. Default: true. */
    autofocus: boolean;
    throttle: number;
    /**
     * Compose your own Tiptap extensions array on top of the defaults.
     * Receives the default extension list and returns the final list.
     * Example: `(d) => [...d, MyExtension]`
     */
    extensions: ExtensionsResolver;
    /** Compose slash-menu items on top of the defaults. */
    slashItems: SlashItemsResolver;
    /** Compose turn-into menu items on top of the defaults. */
    turnIntoItems: TurnIntoItemsResolver;
    /**
     * Engine used by Shiki for code-block syntax highlighting.
     * - `"js"` (default): pure-JS regex engine. ~20 KB gzipped lazy chunk. Slow
     *   per-token; only matters in very large code blocks.
     * - `"wasm"`: WASM oniguruma engine. ~230 KB gzipped lazy chunk. Several
     *   times faster, no main-thread lag even in large blocks.
     *
     * Read once when the first code block initializes; later changes are ignored.
     */
    highlightEngine: HighlightEngine;
}
interface OpenNotionViewProps {
    /** Editor instance returned from useOpenNotion(). */
    editor: TypedEditor | null;
    /** Class applied to the container. */
    className?: string | undefined;
}
declare function useOpenNotion({ content, onChange, onReady, onSelectionChange, storageKey, emojiDataUrl, getEmojiUrl, editable, autofocus, throttle, extensions: userExtensions, slashItems: userSlashItems, turnIntoItems: userTurnIntoItems, highlightEngine, }?: Partial<OpenNotionOptions>): TypedEditor | null;
declare const OpenNotionView: react.MemoExoticComponent<({ editor, className }: OpenNotionViewProps) => react_jsx_runtime.JSX.Element | null>;
interface OpenNotionProps extends OpenNotionOptions {
    /** Class applied to the container. */
    className?: string;
}
declare const OpenNotion: react.MemoExoticComponent<({ className, ...options }: OpenNotionProps) => react_jsx_runtime.JSX.Element>;

declare const defaultExtensions: (placeholder?: PlaceholderConfig) => Extensions;

/**
 * Wrap a NodeView component loader so the heavy UI ships in a lazy chunk.
 * The wrapper renders nothing until ProseMirror first mounts a node of the
 * matching type — so docs without that block pay zero (no chunk fetch).
 *
 * Returns `ComponentType<any>` — the loader is responsible for providing a
 * correctly-typed default export. Call-site assignment to a specific
 * `NodeView: ComponentType<TypedNodeViewProps<...>>` remains type-safe.
 */
declare function lazyNodeView(loader: () => Promise<{
    default: ComponentType<any>;
}>): ComponentType<any>;
type OwnAttrs<T extends NodeName> = Omit<NodeAttrs[T], keyof BlockAttrs>;
/**
 * Type-level rewrite: replace `editor: Editor` with `editor: TypedEditor`
 * in a function's `this` context. Used to lift every NodeConfig method
 * whose `this` carries an editor so that consumers (and us internally)
 * get registry-aware narrowing on `this.editor.isActive(...)`,
 * `this.editor.getJSON()`, and `this.editor.getAttributes(...)` without
 * casting.
 *
 * Pure type-level — no runtime effect.
 */
type WithTypedEditor<F> = (F extends (this: infer This, ...args: infer A) => infer R ? This extends {
    editor: Editor$1;
} ? (this: Omit<This, "editor"> & {
    editor: TypedEditor;
}, ...args: A) => R : F : F) | Extract<F, null | undefined>;
/**
 * NodeConfig method keys whose `this` carries an editor. Omitted from the
 * base `NodeConfig` and re-added via `TypedThisOverlay` with `editor`
 * narrowed to `TypedEditor`.
 *
 *   - `addCommands`, `addKeyboardShortcuts`, `addInputRules`,
 *     `addPasteRules`, `addProseMirrorPlugins`, `addStorage` — config
 *     builders.
 *   - `on*` — every Tiptap lifecycle hook (`onCreate`, `onUpdate`,
 *     `onSelectionUpdate`, `onTransaction`, `onFocus`, `onBlur`,
 *     `onDestroy`, `onBeforeCreate`, `onContentError`, `onDrop`,
 *     `onPaste`, `onDelete`).
 *
 * `addOptions` / `addGlobalAttributes` / `addExtensions` are deliberately
 * not in this list — their `this` doesn't carry an editor.
 */
type TypedThisKeys = "addStorage" | "addCommands" | "addKeyboardShortcuts" | "addInputRules" | "addPasteRules" | "addProseMirrorPlugins" | `on${string}`;
type TypedThisOverlay<Config> = {
    [K in keyof Config as K extends TypedThisKeys ? K : never]?: WithTypedEditor<Config[K]>;
};
type TypedNodeConfig<T extends NodeName, Options = any, Storage = any> = Omit<NodeConfig<Options, Storage>, "addAttributes" | "parseHTML" | "renderHTML" | "addNodeView" | TypedThisKeys> & TypedThisOverlay<NodeConfig<Options, Storage>> & ThisType<{
    options: Options;
    name: string;
    storage: Storage;
}> & {
    name: T;
    group?: string;
    content?: string;
    addAttributes?: () => {
        [K in keyof OwnAttrs<T>]-?: {
            default: OwnAttrs<T>[K] | null;
            parseHTML?: (el: HTMLElement) => OwnAttrs<T>[K] | null;
            renderHTML?: (attrs: OwnAttrs<T>) => Record<string, string>;
        };
    };
    parseHTML?: () => {
        tag: string;
        getAttrs?: (el: HTMLElement) => OwnAttrs<T> | false;
    }[];
    renderHTML?: (props: {
        node: {
            attrs: NodeAttrs[T];
        };
        HTMLAttributes: Record<string, string>;
    }) => unknown;
    NodeView?: ComponentType<TypedNodeViewProps<T>>;
};
declare function createNode<T extends NodeName, Options = any, Storage = any>(config: TypedNodeConfig<T, Options, Storage>): Node$1<Options, Storage>;
/**
 * Define a custom block (or inline) node with full editor-aware type
 * safety. Alias of {@link createNode} — same signature, same behavior —
 * but the JSDoc walks through the consumer extension flow.
 *
 * ## 1. Declare the node's JSON shape via declaration merging
 *
 * Add an entry to the appropriate registry in `@open-notion/serializers`
 * — `BlockNodeDefs` for block-level, `InlineNodeDefs` for inline:
 *
 * ```ts
 * declare module "@open-notion/serializers" {
 *   interface BlockNodeDefs {
 *     githubLink: {
 *       type: "githubLink";
 *       attrs: BlockAttrs & { url: string; pr?: number };
 *       content?: InlineNode[];
 *     };
 *   }
 * }
 * ```
 *
 * After this single declaration, `"githubLink"` flows into `NodeName`,
 * `NodeAttrs["githubLink"]` becomes the consumer's attrs shape,
 * `editor.isActive("githubLink")` is typed, and
 * `editor.getJSON().content` can include `githubLink` nodes.
 *
 * ## 2. Define the extension
 *
 * `name` autocompletes from the registry. `addAttributes` is checked
 * against your attrs shape. `NodeView` receives a fully typed
 * `node.attrs`. Inside hooks and config methods (`addCommands`,
 * `onCreate`, etc.), `this.editor` is `TypedEditor` so
 * `this.editor.isActive("…")` / `getJSON()` / `getAttributes("…")` are
 * narrowed against the registry.
 *
 * ```ts
 * export const GithubLink = defineBlock({
 *   name: "githubLink",
 *   group: "inline",
 *   inline: true,
 *
 *   addAttributes: () => ({
 *     url: { default: "" },
 *     pr:  { default: null },
 *   }),
 *
 *   addCommands() {
 *     return {
 *       setGithubLink: (url: string) => ({ commands }) =>
 *         commands.insertContent({ type: "githubLink", attrs: { url } }),
 *     };
 *   },
 *
 *   NodeView: ({ node }) => <a href={node.attrs.url}>{node.attrs.url}</a>,
 * });
 * ```
 *
 * ## 3. (Optional) Augment Tiptap Commands for chain support
 *
 * ```ts
 * declare module "@tiptap/core" {
 *   interface Commands<ReturnType> {
 *     githubLink: {
 *       setGithubLink: (url: string) => ReturnType;
 *     };
 *   }
 * }
 * ```
 *
 * Now `editor.chain().setGithubLink(url).run()` is typed.
 *
 * ## 4. Plug into the editor
 *
 * ```tsx
 * const editor = useOpenNotion({
 *   extensions: (defaults) => [...defaults, GithubLink],
 *   slashItems: (defaults) => [...defaults, {
 *     id: "github-link",
 *     title: "GitHub link",
 *     icon: GithubIcon,
 *     group: "Embed",
 *     action: (editor, range) =>
 *       editor.chain().focus().deleteRange(range).setGithubLink("").run(),
 *   }],
 * });
 * ```
 */
declare const defineBlock: typeof createNode;
type TypedExtendConfig<T extends NodeName> = Omit<TypedNodeConfig<T>, "name" | "addAttributes"> & {
    addAttributes?: (parent: () => Record<string, unknown>) => {
        [K in keyof OwnAttrs<T>]-?: {
            default: OwnAttrs<T>[K] | null;
            parseHTML?: (el: HTMLElement) => OwnAttrs<T>[K] | null;
            renderHTML?: (attrs: OwnAttrs<T>) => Record<string, string>;
        };
    };
};
declare function extendNode<T extends NodeName>(base: Node$1, config: TypedExtendConfig<T>): ReturnType<typeof Node$1.create>;

export { type EntityName, type ExtensionsResolver, type GetEmojiUrl, type MarkAttrs, type MarkName, type NodeAttrs, type NodeName, OpenNotion, type OpenNotionOptions, type OpenNotionProps, OpenNotionView, type OpenNotionViewProps, type PlaceholderConfig, type SlashItem, type SlashItemsResolver, type TurnIntoItem, type TurnIntoItemsResolver, type TypedEditor, type TypedNodeViewProps, createNode, defaultExtensions, defineBlock, extendNode, lazyNodeView, useOpenNotion };
