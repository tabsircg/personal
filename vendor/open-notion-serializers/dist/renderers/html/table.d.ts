import type { TableCellNode, TableHeaderNode, TableNode, TableRowNode } from "../../jsonContent";
export declare function buildColgroup(table: TableNode): string;
export declare function renderTableCell(node: TableCellNode | TableHeaderNode): Promise<string>;
export declare function renderTableRow(node: TableRowNode): Promise<string>;
export declare function renderTable(node: TableNode): Promise<string>;
//# sourceMappingURL=table.d.ts.map