// src/components/composites/toast/toast-store.ts
var DEFAULT_TOASTER_CONFIG = {
  position: "bottom-right",
  duration: 0,
  visibleToasts: 3,
  gap: 0,
  offset: 0,
  expand: false
};
var DURATION = {
  default: 5e3,
  success: 5e3,
  info: 5e3,
  warning: 8e3,
  error: 8e3,
  loading: Infinity
  // sticky until updated/dismissed
};
var uid = 0;
var timers = /* @__PURE__ */ new Map();
var store = {
  toasts: [],
  paused: false,
  expanded: false,
  mounted: false,
  config: { ...DEFAULT_TOASTER_CONFIG },
  snap: { toasts: [], paused: false, expanded: false },
  listeners: /* @__PURE__ */ new Set(),
  subscribe(l) {
    store.listeners.add(l);
    return () => store.listeners.delete(l);
  },
  get: () => store.snap,
  emit() {
    store.snap = { toasts: store.toasts.slice(), paused: store.paused, expanded: store.expanded };
    store.listeners.forEach((l) => l());
  },
  add(t) {
    const twin = store.toasts.find(
      (x) => !x.node && !t.node && x.tone === t.tone && x.message === t.message && x.description === t.description
    );
    if (twin) return store.update(twin.id, { count: twin.count + 1 });
    store.toasts.push(t);
    store.schedule(t);
    store.emit();
    return t.id;
  },
  update(id, patch) {
    const t = store.toasts.find((x) => x.id === id);
    if (!t) return id;
    Object.assign(t, patch);
    if ("tone" in patch || "duration" in patch || "count" in patch) {
      t.remaining = t.duration;
      t.timerKey++;
      store.schedule(t);
    }
    store.emit();
    return id;
  },
  dismiss(id) {
    const gone = id == null ? store.toasts : store.toasts.filter((t) => t.id === id);
    gone.forEach((t) => {
      clearTimeout(timers.get(t.id));
      timers.delete(t.id);
    });
    store.toasts = id == null ? [] : store.toasts.filter((t) => t.id !== id);
    store.emit();
  },
  schedule(t) {
    clearTimeout(timers.get(t.id));
    timers.delete(t.id);
    if (!isFinite(t.duration)) return;
    if (store.paused) return;
    t.expiresAt = performance.now() + t.remaining;
    timers.set(
      t.id,
      setTimeout(() => store.dismiss(t.id), t.remaining)
    );
  },
  pause() {
    if (store.paused) return;
    store.paused = true;
    store.toasts.forEach((t) => {
      if (timers.has(t.id)) {
        clearTimeout(timers.get(t.id));
        timers.delete(t.id);
        t.remaining = Math.max(0, (t.expiresAt ?? performance.now()) - performance.now());
      }
    });
    store.emit();
  },
  resume() {
    if (!store.paused) return;
    store.paused = false;
    store.toasts.forEach((t) => store.schedule(t));
    store.emit();
  },
  setExpanded(v) {
    if (v === store.expanded) return;
    store.expanded = v;
    store.emit();
  }
};
var warned = false;
var warnScheduled = false;
function warnIfDetached() {
  if (store.mounted || warned || warnScheduled || typeof window === "undefined") return;
  warnScheduled = true;
  setTimeout(() => {
    warnScheduled = false;
    if (store.mounted || warned) return;
    warned = true;
    console.warn(
      "premium-ds: a toast was triggered but no <Toaster /> is mounted, so nothing will render. Mount <Toaster /> once near your app root."
    );
  });
}
function resolveDuration(tone, opt) {
  if (opt != null) return opt;
  const toneDefault = DURATION[tone];
  if (toneDefault === Infinity || store.config.duration <= 0) return toneDefault;
  return store.config.duration;
}
function make(tone, message, opts = {}) {
  warnIfDetached();
  const id = opts.id != null ? String(opts.id) : "toast-" + ++uid;
  const duration = resolveDuration(tone, opts.duration);
  if (store.toasts.some((t) => t.id === id)) {
    return store.update(id, {
      tone,
      message,
      duration,
      description: opts.description != null ? opts.description : null,
      action: opts.action != null ? opts.action : null
    });
  }
  return store.add({
    id,
    tone,
    message,
    description: opts.description != null ? opts.description : null,
    action: opts.action != null ? opts.action : null,
    duration,
    remaining: duration,
    count: 1,
    timerKey: 0,
    node: null,
    dismissible: true
  });
}
var toast = ((message, opts) => make("default", message, opts));
toast.success = (m, o) => make("success", m, o);
toast.error = (m, o) => make("error", m, o);
toast.warning = (m, o) => make("warning", m, o);
toast.info = (m, o) => make("info", m, o);
toast.loading = (m, o) => make("loading", m, o);
toast.dismiss = (id) => store.dismiss(id);
toast.update = (id, patch = {}) => {
  if (patch.tone && patch.duration == null) patch = { ...patch, duration: DURATION[patch.tone] };
  return store.update(id, patch);
};
toast.promise = function(promise, msgs = {}) {
  const id = make("loading", msgs.loading != null ? msgs.loading : "Working...");
  const text = (m, fallback, v) => typeof m === "function" ? m(v) : m != null ? m : fallback;
  promise.then(
    (v) => toast.update(id, { tone: "success", message: text(msgs.success, "Done", v) }),
    (e) => toast.update(id, { tone: "error", message: text(msgs.error, "Something went wrong", e) })
  );
  return promise;
};
toast.custom = (node, opts = {}) => {
  warnIfDetached();
  const id = opts.id != null ? String(opts.id) : "toast-" + ++uid;
  const duration = opts.duration != null ? opts.duration : Infinity;
  if (store.toasts.some((t) => t.id === id)) return store.update(id, { node });
  return store.add({
    id,
    tone: "custom",
    node,
    message: null,
    description: null,
    action: null,
    duration,
    remaining: duration,
    count: 1,
    timerKey: 0,
    dismissible: opts.dismissible === true
  });
};
var UIToast = store;

export { DEFAULT_TOASTER_CONFIG, UIToast, toast };
//# sourceMappingURL=chunk-YQ7XRRX7.js.map
//# sourceMappingURL=chunk-YQ7XRRX7.js.map