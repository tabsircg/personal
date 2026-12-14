'use client';import { useScrollEdges } from './chunk-B2N7XDOQ.js';
import { Odometer } from './chunk-QNNLPA6N.js';
import { UIMotion } from './chunk-B2HIF5MS.js';
import { Button } from './chunk-EAT7SVOQ.js';
import { Checkbox } from './chunk-3E7TQUFE.js';
import './chunk-5VSTYW2N.js';
import { Icon } from './chunk-TNMQDZEY.js';
import './table.css';
import { useState, useRef, useMemo } from 'react';
import { motion } from 'motion/react';
import { jsxs, jsx } from 'react/jsx-runtime';

function tblCompare(a, b) {
  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), void 0, { numeric: true, sensitivity: "base" });
}
function Table({
  columns = [],
  rows = [],
  rowKey = "id",
  label,
  selectable = false,
  onSelectionChange,
  bulkActions,
  selectionLabel,
  defaultSort = null,
  onSortChange,
  density = "cozy",
  pinFirst = true,
  loading = false,
  empty,
  footer,
  onRowClick,
  className = "",
  htmlProps
}) {
  const [sort, setSort] = useState(defaultSort);
  const [selected, setSelected] = useState(() => /* @__PURE__ */ new Set());
  const wrapRef = useRef(null);
  const scrollRef = useRef(null);
  const lastIdxRef = useRef(-1);
  const shiftRef = useRef(false);
  const lastCountRef = useRef(0);
  const keyOf = (row) => row[rowKey];
  const sortedRows = useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.key === sort.key);
    if (!col) return rows;
    const get = typeof col.sortBy === "function" ? col.sortBy : col.sortBy ? (r) => r[col.sortBy] : (r) => r[col.key];
    const dir = sort.dir === "desc" ? -1 : 1;
    return rows.slice().sort((a, b) => dir * tblCompare(get(a), get(b)));
  }, [rows, columns, sort]);
  function cycleSort(col) {
    const next = sort && sort.key === col.key ? { key: col.key, dir: sort.dir === "asc" ? "desc" : "asc" } : { key: col.key, dir: "asc" };
    setSort(next);
    if (onSortChange) onSortChange(next);
  }
  const allSelected = sortedRows.length > 0 && sortedRows.every((r) => selected.has(keyOf(r)));
  const someSelected = selected.size > 0 && !allSelected;
  function commitSelection(next) {
    setSelected(next);
    if (onSelectionChange) onSelectionChange(Array.from(next));
  }
  function clearSelection() {
    lastIdxRef.current = -1;
    commitSelection(/* @__PURE__ */ new Set());
  }
  function toggleAll() {
    const next = /* @__PURE__ */ new Set();
    if (!allSelected) sortedRows.forEach((r) => next.add(keyOf(r)));
    commitSelection(next);
  }
  function toggleRow(idx) {
    const next = new Set(selected);
    const on = !next.has(keyOf(sortedRows[idx]));
    if (shiftRef.current && lastIdxRef.current >= 0 && lastIdxRef.current !== idx) {
      const lo = Math.min(lastIdxRef.current, idx);
      const hi = Math.max(lastIdxRef.current, idx);
      for (let i = lo; i <= hi; i++) {
        const k = keyOf(sortedRows[i]);
        if (on) next.add(k);
        else next.delete(k);
      }
    } else if (on) {
      next.add(keyOf(sortedRows[idx]));
    } else {
      next.delete(keyOf(sortedRows[idx]));
    }
    lastIdxRef.current = idx;
    shiftRef.current = false;
    commitSelection(next);
  }
  useScrollEdges(
    scrollRef,
    (edges, el) => {
      const w = wrapRef.current;
      if (!w) return;
      const set = (attr, on) => {
        if (on) w.setAttribute(attr, "");
        else w.removeAttribute(attr);
      };
      set("data-scrolled", el.scrollTop > 0);
      set("data-x-back", edges.left);
      set("data-x-more", edges.right);
    },
    { content: true }
  );
  function cellMods(col, i) {
    const a = [];
    if (col.align === "end") a.push("tbl__cell--end");
    if (col.align === "center") a.push("tbl__cell--center");
    if (col.grow) a.push("tbl__cell--grow");
    if (col.hideBelow) a.push("tbl__cell--hide-" + col.hideBelow);
    if (pinFirst && i === 0) {
      a.push("tbl__cell--pin", "tbl__cell--pinEdge");
      if (selectable) a.push("tbl__cell--pinOff");
    }
    return a;
  }
  const t = UIMotion.t;
  const colCount = columns.length + (selectable ? 1 : 0);
  const showEmpty = !loading && sortedRows.length === 0;
  const checkCellCls = "tbl__cell--check" + (pinFirst ? " tbl__cell--pin" : "");
  const bulkOpen = selectable && selected.size > 0;
  if (selected.size > 0) lastCountRef.current = selected.size;
  const rootCls = [
    "tbl",
    density === "compact" ? "tbl--compact" : "",
    pinFirst ? "tbl--pin" : "",
    loading ? "tbl--loading" : "",
    onRowClick ? "tbl--clickable" : "",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs("div", { ref: wrapRef, className: rootCls, ...htmlProps, children: [
    selectable ? /* @__PURE__ */ jsxs(
      "div",
      {
        className: "tbl__bulk",
        "data-open": bulkOpen ? "" : void 0,
        "aria-hidden": bulkOpen ? void 0 : true,
        role: "toolbar",
        "aria-label": "Selection actions",
        children: [
          /* @__PURE__ */ jsx(
            Checkbox,
            {
              className: "tbl__cbx",
              checked: allSelected,
              indeterminate: someSelected,
              htmlProps: { "aria-label": "Select all rows" },
              onChange: toggleAll
            }
          ),
          /* @__PURE__ */ jsxs("span", { className: "tbl__bulkCount", "aria-live": "polite", "aria-atomic": "true", children: [
            /* @__PURE__ */ jsx(Odometer, { value: bulkOpen ? selected.size : lastCountRef.current }),
            /* @__PURE__ */ jsx("span", { children: " selected" })
          ] }),
          /* @__PURE__ */ jsx("span", { className: "tbl__bulkSpacer" }),
          bulkActions ? bulkActions(Array.from(selected), clearSelection) : null,
          /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", onClick: clearSelection, children: "Clear" })
        ]
      }
    ) : null,
    /* @__PURE__ */ jsxs("div", { className: "tbl__viewport", children: [
      /* @__PURE__ */ jsx("div", { className: "tbl__scroll", ref: scrollRef, children: /* @__PURE__ */ jsxs("table", { className: "tbl__table", "aria-label": label, "aria-busy": loading || void 0, children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
          selectable ? /* @__PURE__ */ jsx("th", { scope: "col", className: checkCellCls, children: /* @__PURE__ */ jsx(
            Checkbox,
            {
              className: "tbl__cbx",
              checked: allSelected,
              indeterminate: someSelected,
              htmlProps: { "aria-label": "Select all rows" },
              onChange: toggleAll
            }
          ) }) : null,
          columns.map((c, i) => {
            const active = sort && sort.key === c.key;
            const cls = (c.sortable ? ["tbl__cell--sortable"] : []).concat(cellMods(c, i));
            return /* @__PURE__ */ jsx(
              "th",
              {
                scope: "col",
                className: cls.join(" "),
                "aria-sort": active ? sort.dir === "asc" ? "ascending" : "descending" : void 0,
                children: c.sortable ? /* @__PURE__ */ jsxs("button", { type: "button", className: "tbl__sort", onClick: () => cycleSort(c), children: [
                  /* @__PURE__ */ jsx("span", { className: "tbl__sortLbl", children: c.label }),
                  /* @__PURE__ */ jsx(
                    "span",
                    {
                      className: "tbl__sortIcon" + (active ? " is-on" : "") + (active && sort.dir === "desc" ? " is-desc" : ""),
                      "aria-hidden": "true",
                      children: /* @__PURE__ */ jsx(Icon, { name: "arrow-up", size: "sm" })
                    }
                  )
                ] }) : c.label != null ? /* @__PURE__ */ jsx("span", { className: "tbl__hLbl", children: c.label }) : null
              },
              c.key
            );
          })
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { children: showEmpty ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: colCount, className: "tbl__emptyCell", children: empty != null ? empty : "Nothing to show" }) }) : sortedRows.map((row, idx) => {
          const k = keyOf(row);
          const isSel = selected.has(k);
          return /* @__PURE__ */ jsxs(
            motion.tr,
            {
              layout: "position",
              transition: t.layout,
              className: "tbl__row",
              "data-selected": isSel ? "" : void 0,
              onClick: onRowClick ? () => onRowClick(row) : void 0,
              children: [
                selectable ? /* @__PURE__ */ jsx("td", { className: checkCellCls, onClick: (e) => e.stopPropagation(), children: /* @__PURE__ */ jsx(
                  Checkbox,
                  {
                    className: "tbl__cbx",
                    checked: isSel,
                    htmlProps: {
                      "aria-label": selectionLabel ? selectionLabel(row) : "Select row",
                      onClick: (e) => {
                        shiftRef.current = e.shiftKey;
                      }
                    },
                    onChange: () => toggleRow(idx)
                  }
                ) }) : null,
                columns.map((c, i) => /* @__PURE__ */ jsx(
                  "td",
                  {
                    className: cellMods(c, i).concat(c.mono ? ["tbl__cell--mono"] : []).concat(c.strong ? ["tbl__cell--strong"] : []).join(" "),
                    children: c.render ? c.render(row) : row[c.key]
                  },
                  c.key
                ))
              ]
            },
            k
          );
        }) })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "tbl__edge tbl__edge--l", "aria-hidden": "true" }),
      /* @__PURE__ */ jsx("div", { className: "tbl__edge tbl__edge--r", "aria-hidden": "true" })
    ] }),
    footer ? /* @__PURE__ */ jsx("div", { className: "tbl__foot", children: footer }) : null
  ] });
}

export { Table };
//# sourceMappingURL=table.js.map
//# sourceMappingURL=table.js.map