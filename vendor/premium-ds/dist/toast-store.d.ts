type ToastTone = 'default' | 'success' | 'error' | 'warning' | 'info' | 'loading' | 'custom';
interface ToastAction {
    label: string;
    onClick: () => void;
}
interface ToastOptions {
    id?: string | number;
    duration?: number;
    description?: string | null;
    action?: ToastAction | null;
}
interface ToastRecord {
    id: string;
    tone: ToastTone;
    message: string | null;
    description: string | null;
    action: ToastAction | null;
    duration: number;
    remaining: number;
    count: number;
    timerKey: number;
    node: unknown;
    dismissible: boolean;
    expiresAt?: number;
}
interface ToastSnapshot {
    toasts: ToastRecord[];
    paused: boolean;
    expanded: boolean;
}
type ToastPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
interface ToasterConfig {
    position: ToastPosition;
    duration: number;
    visibleToasts: number;
    gap: number;
    offset: number;
    expand: boolean;
}
declare const DEFAULT_TOASTER_CONFIG: ToasterConfig;
interface ToastStore {
    toasts: ToastRecord[];
    paused: boolean;
    expanded: boolean;
    mounted: boolean;
    config: ToasterConfig;
    snap: ToastSnapshot;
    listeners: Set<() => void>;
    subscribe(l: () => void): () => void;
    get(): ToastSnapshot;
    emit(): void;
    add(t: ToastRecord): string;
    update(id: string, patch: Partial<ToastRecord>): string;
    dismiss(id?: string | null): void;
    schedule(t: ToastRecord): void;
    pause(): void;
    resume(): void;
    setExpanded(v: boolean): void;
}
type PromiseMsg<V> = string | ((v: V) => string);
interface ToastPromiseMsgs<T> {
    loading?: string;
    success?: PromiseMsg<T>;
    error?: PromiseMsg<unknown>;
}
interface ToastApi {
    (message: string, opts?: ToastOptions): string;
    success(m: string, o?: ToastOptions): string;
    error(m: string, o?: ToastOptions): string;
    warning(m: string, o?: ToastOptions): string;
    info(m: string, o?: ToastOptions): string;
    loading(m: string, o?: ToastOptions): string;
    dismiss(id?: string | null): void;
    update(id: string, patch?: Partial<ToastRecord>): string;
    promise<T>(promise: Promise<T>, msgs?: ToastPromiseMsgs<T>): Promise<T>;
    custom(node: unknown, opts?: {
        id?: string | number;
        duration?: number;
        dismissible?: boolean;
    }): string;
}
declare const toast: ToastApi;

declare const UIToast: ToastStore;

export { DEFAULT_TOASTER_CONFIG, type ToastAction, type ToastApi, type ToastOptions, type ToastPosition, type ToastPromiseMsgs, type ToastRecord, type ToastSnapshot, type ToastTone, type ToasterConfig, UIToast, toast };
