import React from "react";

export type DataGridColumn = {
  key: string;
  title: string;
  width?: string;
  render?: (value: unknown, row: Record<string, unknown>) => React.ReactNode;
};

export type DataGridProps = {
  columns: DataGridColumn[];
  rows: Record<string, unknown>[];
};