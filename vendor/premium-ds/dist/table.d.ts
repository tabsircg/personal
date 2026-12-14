import * as react from 'react';
import { ReactNode, HTMLAttributes } from 'react';
import { D as DataAttributes } from './dom-props-C0jrllBw.js';

type TableAlign = 'start' | 'end' | 'center';
type TableHideBelow = 'sm' | 'md';
interface TableColumn<Row = any> {
    /** Unique column id; also the default data accessor (row[key]). */
    key: string;
    /** Header cell content; omit for a header-less column (e.g. an actions column). */
    label?: ReactNode;
    /** Cell + header alignment. Default 'start'. */
    align?: TableAlign;
    /** Mono + tabular numerals (timestamps, counts, IDs - section E). */
    mono?: boolean;
    /** Identity emphasis: strong text, medium weight. */
    strong?: boolean;
    /** The one greedy column - absorbs slack width. Others size to content. */
    grow?: boolean;
    /** Header becomes a sort control. Sort is local; asc - desc, no third state. */
    sortable?: boolean;
    /** Sort accessor: a row property name, or a function. Defaults to row[key]. */
    sortBy?: string | ((row: Row) => unknown);
    /** Collapse this column below a container breakpoint (30rem / 42rem). */
    hideBelow?: TableHideBelow;
    /** Custom cell renderer. Defaults to row[key]. */
    render?: (row: Row) => ReactNode;
}
interface TableSort {
    /** `key` of the column being sorted by. */
    key: string;
    /** Sort direction - `asc` or `desc`. */
    dir: 'asc' | 'desc';
}
interface TableProps<Row = any> {
    /** Column defs, rendered left to right. */
    columns: TableColumn<Row>[];
    /** The row data; sorted locally per the active sort before render. */
    rows: Row[];
    /** Row identity property. Default 'id'. Must be unique and stable. */
    rowKey?: string;
    /** aria-label for the <table>. */
    label?: string;
    /** Checkbox column + bulk bar. Selection is a Set of row keys, owned here. */
    selectable?: boolean;
    /** Fires with the selected row keys after every selection change. */
    onSelectionChange?: (keys: Array<string | number>) => void;
    /** Rendered in the bulk bar between the count and the built-in Clear. */
    bulkActions?: (keys: Array<string | number>, clear: () => void) => ReactNode;
    /** Per-row checkbox aria-label. Default 'Select row'. */
    selectionLabel?: (row: Row) => string;
    /** Initial sort; sorting stays local and uncontrolled after that. */
    defaultSort?: TableSort | null;
    /** Notification only - fires after the local sort updates. */
    onSortChange?: (sort: TableSort) => void;
    /** Row rhythm. Default 'cozy' (46px rows); 'compact' is 38px. */
    density?: 'cozy' | 'compact';
    /** Pin checkbox + first column under horizontal overflow. Default true. */
    pinFirst?: boolean;
    /** Rows recede and go inert (list-fetch convention). */
    loading?: boolean;
    /** Shown when rows is empty and not loading. Default 'Nothing to show'. */
    empty?: ReactNode;
    /** Footer strip - pagination, summaries. */
    footer?: ReactNode;
    /** Makes rows clickable (checkbox cell excluded). */
    onRowClick?: (row: Row) => void;
    /** Size the table here - the internal scroller absorbs the constraint. */
    className?: string;
    /** Standard <div> attributes (style, data-*, aria-*, ...) forwarded to the table wrapper. */
    htmlProps?: Omit<HTMLAttributes<HTMLDivElement>, 'className'> & DataAttributes;
}
declare function Table<Row = any>({ columns, rows, rowKey, label, selectable, onSelectionChange, bulkActions, selectionLabel, defaultSort, onSortChange, density, pinFirst, loading, empty, footer, onRowClick, className, htmlProps, }: TableProps<Row>): react.JSX.Element;

export { Table, type TableAlign, type TableColumn, type TableHideBelow, type TableProps, type TableSort };
