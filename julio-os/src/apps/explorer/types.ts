export type ViewMode = "list" | "grid";

export type SortField = "name" | "type" | "modifiedAt";

export type SortDirection = "asc" | "desc";

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}
