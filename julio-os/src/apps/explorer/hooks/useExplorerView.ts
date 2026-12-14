import { useState } from "react";

import type { FileSystemNode } from "../../../types/filesystem";

import type { ViewMode, SortConfig, SortField } from "../types";

export function useExplorerView(items: FileSystemNode[]) {
  const [viewMode, setViewMode] = useState<ViewMode>("list");

  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: "name",
    direction: "asc",
  });

  const changeSort = (field: SortField) => {
    setSortConfig((previous) => ({
      field,
      direction:
        previous.field === field && previous.direction === "asc"
          ? "desc"
          : "asc",
    }));
  };

  const sortedItems = [...items].sort((a, b) => {
    if (a.type !== b.type) {
      return a.type === "directory" ? -1 : 1;
    }

    let result = 0;

    switch (sortConfig.field) {
      case "name":
        result = a.name.localeCompare(b.name, "es", {
          numeric: true,
        });
        break;

      case "type": {
        const typeA = a.type === "file" ? a.fileType : "directory";
        const typeB = b.type === "file" ? b.fileType : "directory";

        result = typeA.localeCompare(typeB);
        break;
      }

      case "modifiedAt":
        result = (a.modifiedAt ?? "").localeCompare(b.modifiedAt ?? "");
        break;
    }

    return sortConfig.direction === "asc" ? result : -result;
  });

  return {
    viewMode,
    setViewMode,
    sortConfig,
    changeSort,
    sortedItems,
  };
}
