'use client';import { useAnchorPosition } from './chunk-O3ZRVU5H.js';
import { OverlayPortal, useOverlayEntry, useOutsidePress } from './chunk-DQZGGZYS.js';
import { useGlide, GlidePill } from './chunk-FMDDQ4BK.js';
import { resolveMotionTiming } from './chunk-764AOT7U.js';
import { IconSlot } from './chunk-IWAAXF3R.js';
import { UIMotion } from './chunk-B2HIF5MS.js';
import { Button } from './chunk-EAT7SVOQ.js';
import { Collapse } from './chunk-N2OFUMWR.js';
import { Icon } from './chunk-TNMQDZEY.js';
import { useState, useRef, useId, useMemo, useEffect, useLayoutEffect, Fragment } from 'react';
import { jsxs, jsx } from 'react/jsx-runtime';
import { AnimatePresence, motion } from 'motion/react';

// src/components/composites/select/core/types.ts
function normalize(options) {
  const grouped = options.length > 0 && options[0] && Array.isArray(options[0].options);
  const groups = grouped ? options.map((g) => ({ label: g.label, options: g.options || [] })) : [{ label: null, options }];
  return { groups, flat: groups.flatMap((g) => g.options) };
}
var matches = (o, q) => !q || (o.label + " " + (o.description || "")).toLowerCase().includes(q.toLowerCase());

// src/components/composites/select/core/use-listbox.ts
function useListbox({
  options,
  disabled,
  loading,
  searchable,
  id,
  idPrefix,
  isSelected,
  onCommit,
  closeOnCommit
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(-1);
  const typeahead = useRef({ buf: "", t: 0 });
  const triggerRef = useRef(null), listRef = useRef(null), searchRef = useRef(null);
  const autoId = useId();
  const baseId = id || idPrefix + autoId;
  const menuId = baseId + "-menu";
  const listId = baseId + "-list";
  const glide = useGlide(listRef);
  const { groups, flat } = useMemo(() => normalize(options), [options]);
  const navItems = useMemo(() => flat.filter((o) => matches(o, query)), [flat, query]);
  const show = () => {
    if (!disabled && !loading) setOpen(true);
  };
  const hide = () => setOpen(false);
  const returnFocus = () => triggerRef.current && triggerRef.current.focus();
  function commit(opt) {
    if (!opt || opt.disabled) return;
    onCommit(opt);
    if (closeOnCommit) {
      hide();
      returnFocus();
    }
  }
  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const sel = navItems.findIndex((o) => isSelected(o.value) && !o.disabled);
    const first = navItems.findIndex((o) => !o.disabled);
    setActiveIdx(sel >= 0 ? sel : first);
    const ref = searchable ? searchRef : listRef;
    setTimeout(() => {
      if (ref.current) ref.current.focus();
    }, 0);
  }, [open]);
  useEffect(() => {
    const list = listRef.current;
    if (!open || activeIdx < 0 || !list) return;
    const el = list.querySelector('[data-idx="' + activeIdx + '"]');
    if (!el) return;
    if (el.offsetTop < list.scrollTop) list.scrollTop = el.offsetTop;
    else if (el.offsetTop + el.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = el.offsetTop + el.offsetHeight - list.clientHeight;
  }, [activeIdx, open]);
  useLayoutEffect(() => {
    const list = listRef.current;
    const el = open && activeIdx >= 0 && list && list.querySelector('[data-idx="' + activeIdx + '"]');
    if (el) glide.enter(el);
    else glide.leave();
  }, [open, activeIdx, query]);
  function moveActive(dir) {
    if (!navItems.length) return;
    let i = activeIdx;
    for (let s = 0; s < navItems.length; s++) {
      i = (i + dir + navItems.length) % navItems.length;
      if (!navItems[i].disabled) return setActiveIdx(i);
    }
  }
  function edgeActive(toEnd) {
    const order = [...navItems.keys()];
    if (toEnd) order.reverse();
    for (const i of order) if (!navItems[i].disabled) return setActiveIdx(i);
  }
  function typeAhead(ch) {
    const ta = typeahead.current;
    clearTimeout(ta.t);
    ta.buf += ch.toLowerCase();
    ta.t = setTimeout(() => ta.buf = "", 600);
    const i = navItems.findIndex((o) => !o.disabled && o.value.toLowerCase().startsWith(ta.buf));
    if (i >= 0) setActiveIdx(i);
  }
  function onMenuKeyDown(e) {
    switch (e.key) {
      case "Escape":
        e.preventDefault();
        hide();
        returnFocus();
        break;
      case "ArrowDown":
        e.preventDefault();
        moveActive(1);
        break;
      case "ArrowUp":
        e.preventDefault();
        moveActive(-1);
        break;
      case "Home":
        e.preventDefault();
        edgeActive(false);
        break;
      case "End":
        e.preventDefault();
        edgeActive(true);
        break;
      case "Enter":
        e.preventDefault();
        if (activeIdx >= 0) commit(navItems[activeIdx]);
        break;
      case "Tab":
        hide();
        break;
      default:
        if (!searchable && e.key.length === 1 && !e.metaKey && !e.ctrlKey) typeAhead(e.key);
    }
  }
  const optId = (value) => baseId + "-opt-" + encodeURIComponent(value);
  const active = activeIdx >= 0 ? navItems[activeIdx] : void 0;
  const adId = open && active ? optId(active.value) : void 0;
  return {
    open,
    query,
    setQuery,
    triggerRef,
    listRef,
    searchRef,
    baseId,
    menuId,
    listId,
    optId,
    adId,
    groups,
    flat,
    navItems,
    glide,
    isSelected,
    show,
    hide,
    commit,
    activeIdx,
    setActiveIdx,
    onMenuKeyDown
  };
}
function SelectTrigger({
  lb,
  invalid,
  ariaLabel,
  leading,
  text,
  isPlaceholder,
  count,
  htmlProps,
  ...rest
}) {
  const { triggerRef, baseId, open, adId, show, hide } = lb;
  return /* @__PURE__ */ jsxs(
    Button,
    {
      type: "button",
      ref: triggerRef,
      variant: "ghost",
      htmlProps: {
        id: baseId + "-trigger",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": open,
        "aria-controls": baseId + "-list",
        "aria-activedescendant": adId,
        "aria-label": ariaLabel,
        "aria-invalid": invalid || void 0,
        onKeyDown: (e) => {
          if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
            e.preventDefault();
            show();
          }
        },
        ...htmlProps
      },
      onClick: () => open ? hide() : show(),
      iconRight: /* @__PURE__ */ jsx("span", { className: "select__caret", children: /* @__PURE__ */ jsx(Icon, { name: "caret-down", size: "sm" }) }),
      iconLeft: leading && /* @__PURE__ */ jsx("span", { className: "select__leading", children: /* @__PURE__ */ jsx(IconSlot, { size: "sm", children: leading }) }),
      ...rest,
      children: [
        /* @__PURE__ */ jsx("span", { className: "select__value", "data-placeholder": isPlaceholder ? "true" : void 0, children: text }),
        count != null && count > 0 && /* @__PURE__ */ jsxs("span", { className: "select__count", children: [
          "+",
          count
        ] })
      ]
    }
  );
}
var SELECT_MENU_TIMING = {
  open: { duration: "base", ease: "entrance" },
  close: { duration: "base", ease: "exit" }
};
function selectMenuVariants(animation) {
  const t = resolveMotionTiming(animation, SELECT_MENU_TIMING);
  const opacity = (d) => ({ duration: d.duration === 0 ? 0 : UIMotion.dur.fast, ease: d.ease });
  return {
    closed: { opacity: 0, y: -6, scale: 0.96, transition: { ...t.close, opacity: opacity(t.close) } },
    open: { opacity: 1, y: 0, scale: 1, transition: { ...t.open, opacity: opacity(t.open) } }
  };
}
function MenuSurface({ menuId, close, triggerRef, multiple, animation, children }) {
  const menuRef = useRef(null);
  const entry = useOverlayEntry({ nodeRef: menuRef, dismissible: true, requestClose: close });
  useLayoutEffect(() => {
    const apply = () => {
      const t = triggerRef.current;
      if (t && menuRef.current) menuRef.current.style.minWidth = t.getBoundingClientRect().width + "px";
    };
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);
  useAnchorPosition({ side: "bottom", align: "start", arrow: false, triggerRef, panelRef: menuRef });
  useOutsidePress({ entry, refs: [menuRef, triggerRef], enabled: true, onPress: close });
  return /* @__PURE__ */ jsx(
    motion.div,
    {
      ref: menuRef,
      className: "select__menu",
      id: menuId,
      role: "presentation",
      "data-multiple": multiple ? "true" : void 0,
      variants: selectMenuVariants(animation),
      initial: "closed",
      animate: "open",
      exit: "closed",
      children
    }
  );
}
function SelectMenu({ open, menuId, close, triggerRef, multiple, animation, children }) {
  return /* @__PURE__ */ jsx(OverlayPortal, { children: /* @__PURE__ */ jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsx(MenuSurface, { menuId, close, triggerRef, multiple, animation, children }) }) });
}
var defaultCheck = (selected) => selected ? /* @__PURE__ */ jsx(Icon, { name: "check", size: "sm", weight: "bold" }, "on") : null;
function LoadingRows() {
  return /* @__PURE__ */ jsx("div", { className: "select__loading", "aria-busy": "true", "aria-live": "polite", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxs("div", { className: "select__skeleton", children: [
    /* @__PURE__ */ jsx("span", { className: "select__skeleton-dot", "data-pulse": true }),
    /* @__PURE__ */ jsx("span", { className: "select__skeleton-bar", "data-pulse": true })
  ] }, i)) });
}
function EmptyRow({ query }) {
  return /* @__PURE__ */ jsx("div", { className: "select__empty", children: query ? 'No matches for "' + query + '"' : "No options available" });
}
function ListboxPanel({
  lb,
  loading,
  searchable,
  searchPlaceholder,
  ariaLabel,
  multiple,
  animation,
  size = "md",
  check = defaultCheck
}) {
  const navIndex = useMemo(() => new Map(lb.navItems.map((o, i) => [o.value, i])), [lb.navItems]);
  return /* @__PURE__ */ jsxs(
    SelectMenu,
    {
      open: lb.open,
      menuId: lb.menuId,
      close: lb.hide,
      triggerRef: lb.triggerRef,
      multiple,
      animation,
      children: [
        searchable && !loading && /* @__PURE__ */ jsxs("div", { className: "select__search", children: [
          /* @__PURE__ */ jsx(Icon, { name: "magnifying-glass", size: "sm" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              ref: lb.searchRef,
              className: "select__search-input",
              type: "text",
              value: lb.query,
              placeholder: searchPlaceholder,
              "aria-label": searchPlaceholder,
              "aria-controls": lb.listId,
              "aria-activedescendant": lb.adId,
              onChange: (e) => lb.setQuery(e.target.value),
              onKeyDown: lb.onMenuKeyDown
            }
          )
        ] }),
        /* @__PURE__ */ jsxs(
          "div",
          {
            className: "select__list",
            ref: lb.listRef,
            id: lb.listId,
            role: "listbox",
            "aria-multiselectable": multiple || void 0,
            tabIndex: -1,
            "aria-label": ariaLabel,
            onKeyDown: searchable ? void 0 : lb.onMenuKeyDown,
            children: [
              /* @__PURE__ */ jsx(GlidePill, { className: "select__glide", rect: lb.glide.rect, active: lb.glide.active }),
              loading ? /* @__PURE__ */ jsx(LoadingRows, {}) : /* @__PURE__ */ jsxs(Fragment, { children: [
                lb.groups.map((g, gi) => /* @__PURE__ */ jsxs("div", { className: "select__group", role: "group", "aria-label": g.label || void 0, children: [
                  g.label && g.options.some((o) => navIndex.has(o.value)) && /* @__PURE__ */ jsx("div", { className: "select__group-label", children: g.label }),
                  g.options.map((opt) => {
                    const i = navIndex.get(opt.value) ?? -1;
                    const visible = i !== -1;
                    const isSel = lb.isSelected(opt.value);
                    const row = /* @__PURE__ */ jsxs(
                      "div",
                      {
                        id: visible ? lb.optId(opt.value) : void 0,
                        "data-idx": visible ? i : void 0,
                        className: "select__option",
                        role: "option",
                        "aria-selected": isSel,
                        "aria-hidden": !visible || void 0,
                        "aria-disabled": opt.disabled || void 0,
                        "data-selected": isSel ? "true" : void 0,
                        "data-active": visible && i === lb.activeIdx ? "true" : void 0,
                        "data-disabled": opt.disabled ? "true" : void 0,
                        onMouseEnter: () => visible && !opt.disabled && lb.setActiveIdx(i),
                        onMouseDown: (e) => e.preventDefault(),
                        onClick: () => visible && lb.commit(opt),
                        "data-size": size,
                        children: [
                          opt.icon && /* @__PURE__ */ jsx("span", { className: "select__option-icon", children: /* @__PURE__ */ jsx(IconSlot, { size: "sm", children: opt.icon }) }),
                          /* @__PURE__ */ jsxs("span", { className: "select__option-text", children: [
                            /* @__PURE__ */ jsx("span", { className: "select__option-label", children: opt.label }),
                            opt.description && /* @__PURE__ */ jsx("span", { className: "select__option-desc", children: opt.description })
                          ] }),
                          check(isSel) ? /* @__PURE__ */ jsx("span", { className: "select__option-check", children: check(isSel) }) : null
                        ]
                      },
                      opt.value
                    );
                    return searchable ? /* @__PURE__ */ jsx(Collapse, { open: visible, fade: true, children: row }, opt.value) : row;
                  })
                ] }, gi)),
                lb.navItems.length === 0 && /* @__PURE__ */ jsx(EmptyRow, { query: lb.query })
              ] })
            ]
          }
        )
      ]
    }
  );
}

export { ListboxPanel, SelectTrigger, useListbox };
//# sourceMappingURL=chunk-VNU222YJ.js.map
//# sourceMappingURL=chunk-VNU222YJ.js.map