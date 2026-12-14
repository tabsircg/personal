'use client';import { useRef, useLayoutEffect, useEffect, cloneElement } from 'react';
import { createPortal } from 'react-dom';

// src/components/internal/overlay/layer.tsx
var ovStack = [];
function ovOnDocKeyDown(e) {
  if (e.key !== "Escape" || e.defaultPrevented || ovStack.length === 0) return;
  const top = ovStack[ovStack.length - 1];
  if (!top.isDismissible()) return;
  e.preventDefault();
  top.requestClose();
}
function ovIsTop(entry) {
  return ovStack[ovStack.length - 1] === entry;
}
function ovInOverlayAbove(entry, target) {
  const i = ovStack.indexOf(entry);
  return i >= 0 && ovStack.slice(i + 1).some((e) => e.contains(target));
}
function useOverlayEntry({
  nodeRef,
  dismissible,
  requestClose
}) {
  const ref = useRef(null);
  if (!ref.current) {
    ref.current = {
      contains: (t) => Boolean(nodeRef.current && nodeRef.current.contains(t)),
      isDismissible: () => ref.current._dismissible,
      requestClose: () => ref.current._close()
    };
  }
  ref.current._dismissible = dismissible;
  ref.current._close = requestClose;
  useLayoutEffect(() => {
    const entry = ref.current;
    if (ovStack.length === 0) document.addEventListener("keydown", ovOnDocKeyDown);
    ovStack.push(entry);
    if (nodeRef.current) nodeRef.current.style.zIndex = "calc(var(--layer-overlay) + " + (ovStack.length - 1) + ")";
    return () => {
      const i = ovStack.indexOf(entry);
      if (i >= 0) ovStack.splice(i, 1);
      if (ovStack.length === 0) document.removeEventListener("keydown", ovOnDocKeyDown);
    };
  }, []);
  return ref.current;
}
function useOutsidePress({
  entry,
  refs,
  enabled,
  onPress
}) {
  const latest = useRef(null);
  latest.current = { enabled, onPress };
  useEffect(() => {
    const onDown = (e) => {
      if (!latest.current.enabled) return;
      const t = e.target;
      if (refs.some((r) => r.current && r.current.contains(t))) return;
      if (ovInOverlayAbove(entry, t)) return;
      latest.current.onPress();
    };
    document.addEventListener("pointerdown", onDown, true);
    return () => document.removeEventListener("pointerdown", onDown, true);
  }, []);
}
function cloneTrigger(child, props, setNode) {
  const own = child.props;
  const merged = { ...props };
  for (const key of Object.keys(props)) {
    const mine = props[key];
    const theirs = own[key];
    if (key.startsWith("on") && typeof mine === "function" && typeof theirs === "function") {
      merged[key] = (...args) => {
        theirs(...args);
        mine(...args);
      };
    }
  }
  if (setNode) {
    const childRef = child.ref;
    merged.ref = (node) => {
      setNode(node);
      if (typeof childRef === "function") childRef(node);
      else if (childRef && typeof childRef === "object") childRef.current = node;
    };
  }
  return cloneElement(child, merged);
}
function ovResolveChildren(children, close) {
  return typeof children === "function" ? children({ close }) : children;
}
function ovCloneTrigger(trigger, {
  open,
  onPress,
  panelId,
  haspopup,
  triggerRef
}) {
  if (!trigger) return null;
  return cloneTrigger(
    trigger,
    { "aria-haspopup": haspopup, "aria-expanded": open, "aria-controls": open ? panelId : void 0, onClick: onPress },
    (node) => {
      triggerRef.current = node;
    }
  );
}
function OverlayPortal({ children }) {
  const hostRef = useRef(null);
  if (typeof document !== "undefined" && !hostRef.current) {
    hostRef.current = document.createElement("div");
    hostRef.current.setAttribute("data-overlay-root", "");
  }
  useLayoutEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    document.body.appendChild(el);
    return () => el.remove();
  }, []);
  if (!hostRef.current) return null;
  return createPortal(children, hostRef.current);
}

export { OverlayPortal, cloneTrigger, ovCloneTrigger, ovInOverlayAbove, ovIsTop, ovResolveChildren, useOutsidePress, useOverlayEntry };
//# sourceMappingURL=chunk-DQZGGZYS.js.map
//# sourceMappingURL=chunk-DQZGGZYS.js.map