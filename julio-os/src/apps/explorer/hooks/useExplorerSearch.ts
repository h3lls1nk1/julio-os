import { useMemo, useState } from "react";
import { searchFiles } from "../../../utils/filesystem";

export function useExplorerSearch(currentPath: string) {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const hasQuery = query.trim().length > 0;

  const results = useMemo(() => {
    if (!hasQuery) return [];

    return searchFiles(query, currentPath);
  }, [query, currentPath, hasQuery]);

  const openSearch = () => {
    setIsSearching(true);
  };

  const closeSearch = () => {
    setQuery("");
    setIsSearching(false);
  };

  return {
    query,
    setQuery,
    isSearching,
    hasQuery,
    results,
    openSearch,
    closeSearch,
  };
}
