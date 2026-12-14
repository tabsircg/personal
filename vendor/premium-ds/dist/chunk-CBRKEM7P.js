'use client';import { ovIsTop, ovInOverlayAbove } from './chunk-DQZGGZYS.js';
import { useEffect, Children } from 'react';
import { motion } from 'motion/react';
import { jsxs } from 'react/jsx-runtime';

function useReturnFocus(nodeRef) {
  useEffect(() => {
    const prev = document.activeElement;
    return () => {
      const a = document.activeElement;
      const orphaned = !a || a === document.body || nodeRef.current && nodeRef.current.contains(a);
      if (orphaned && prev && prev.isConnected && typeof prev.focus === "function") {
        queueMicrotask(() => {
          if (prev.isConnected) prev.focus({ preventScroll: true });
        });
      }
    };
  }, []);
}
var OV_FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
function useFocusTrap({ panelRef, entry }) {
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return void 0;
    const focusables = () => Array.from(panel.querySelectorAll(OV_FOCUSABLE)).filter(
      (el) => el.offsetParent !== null || el === document.activeElement
    );
    const seed = panel.querySelector("[autofocus], [data-autofocus]") || focusables()[0] || panel;
    seed.focus({ preventScroll: true });
    const onKeyDown = (e) => {
      if (e.key !== "Tab") return;
      const f = focusables();
      if (f.length === 0) {
        e.preventDefault();
        return;
      }
      const cur = document.activeElement;
      if (e.shiftKey) {
        if (cur === f[0] || cur === panel) {
          e.preventDefault();
          f[f.length - 1].focus();
        }
      } else if (cur === f[f.length - 1]) {
        e.preventDefault();
        f[0].focus();
      }
    };
    const onFocusIn = (e) => {
      if (panel.contains(e.target)) return;
      if (!ovIsTop(entry) || ovInOverlayAbove(entry, e.target)) return;
      (focusables()[0] || panel).focus({ preventScroll: true });
    };
    panel.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      panel.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, []);
}
function ovPanelElement({
  asChild,
  children,
  prepend = null,
  nodeRef,
  className,
  motionProps
}) {
  const merged = (...parts) => parts.filter(Boolean).join(" ");
  if (asChild) {
    const child = Children.only(children);
    if (typeof child.type === "string") {
      const Tag = motion[child.type];
      const composedRef = (node) => {
        nodeRef.current = node;
        const r = child.ref;
        if (typeof r === "function") r(node);
        else if (r) r.current = node;
      };
      return /* @__PURE__ */ jsxs(
        Tag,
        {
          ...child.props,
          ...motionProps,
          ref: composedRef,
          className: merged(className, motionProps.className, child.props.className),
          style: { ...motionProps.style, ...child.props.style },
          children: [
            prepend,
            child.props.children
          ]
        }
      );
    }
    console.warn("[premium-ds] asChild requires a DOM-element child - falling back to a wrapper");
  }
  return /* @__PURE__ */ jsxs(
    motion.div,
    {
      ...motionProps,
      ref: nodeRef,
      className: merged(className, motionProps.className),
      children: [
        prepend,
        children
      ]
    }
  );
}

export { ovPanelElement, useFocusTrap, useReturnFocus };
//# sourceMappingURL=chunk-CBRKEM7P.js.map
//# sourceMappingURL=chunk-CBRKEM7P.js.map