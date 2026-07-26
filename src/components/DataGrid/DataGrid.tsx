import "./DataGrid.css";
import type { DataGridProps } from "./types";

export default function DataGrid({
  columns,
  rows,
}: DataGridProps) {
  return (
    <div className="zg-grid">

      <div
        className="zg-header"
        style={{
          gridTemplateColumns: columns
            .map((col) => col.width ?? "1fr")
            .join(" "),
        }}
      >
        {columns.map((column) => (
          <div
            key={column.key}
            className="zg-header-cell"
          >
            {column.title}
          </div>
        ))}
      </div>

      {rows.map((row, index) => (
        <div
          key={index}
          className="zg-row"
          style={{
            gridTemplateColumns: columns
              .map((col) => col.width ?? "1fr")
              .join(" "),
          }}
        >
          {columns.map((column) => (
            <div
              key={column.key}
              className="zg-cell"
            >
              {column.render
                ? column.render(row[column.key], row)
                : String(row[column.key] ?? "")}
            </div>
          ))}
        </div>
      ))}

    </div>
  );
}