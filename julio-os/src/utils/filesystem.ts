import type { DirectoryNode, FileSystemNode, SearchResult } from "../types/filesystem";

import { filesystem } from "../data/filesystem";

import { HOME_PATH } from "../config/filesystem";

export { HOME_PATH };

export function normalizePath(path: string): string {
  const segments = path.split("/");
  const result: string[] = [];

  for (const segment of segments) {
    if (!segment || segment === ".") continue;

    if (segment === "..") {
      result.pop();
      continue;
    }

    result.push(segment);
  }

  return "/" + result.join("/");
}

export function getNodeByPath(path: string): FileSystemNode | null {
  const normalizedPath = normalizePath(path);

  if (normalizedPath === HOME_PATH) {
    return filesystem;
  }

  if (!normalizedPath.startsWith(`${HOME_PATH}/`)) {
    return null;
  }

  const relativePath = normalizedPath.slice(HOME_PATH.length);

  const segments = relativePath.split("/").filter(Boolean);

  let current: FileSystemNode = filesystem;

  for (const segment of segments) {
    if (current.type !== "directory") return null;

    const next: FileSystemNode | undefined = current.children.find(
      (child) => child.name === segment,
    );

    if (!next) return null;

    current = next;
  }

  return current;
}

export function getDirectoryByPath(path: string): DirectoryNode | null {
  const node = getNodeByPath(path);

  if (!node || node.type !== "directory") {
    return null;
  }

  return node;
}

export function getParentPath(path: string): string {
  const normalizedPath = normalizePath(path);

  if (
    normalizedPath === HOME_PATH ||
    !normalizedPath.startsWith(`${HOME_PATH}/`)
  ) {
    return HOME_PATH;
  }

  const segments = normalizedPath.split("/");

  segments.pop();

  return segments.join("/");
}

export function joinPath(currentPath: string, name: string): string {
  return normalizePath(`${currentPath}/${name}`);
}

export function listDirectory(
  path: string,
  showHidden = false,
): FileSystemNode[] {
  const directory = getDirectoryByPath(path);

  if (!directory) return [];

  return directory.children
    .filter((node) => showHidden || !node.hidden)
    .sort((a, b) => {
      if (a.type !== b.type) {
        return a.type === "directory" ? -1 : 1;
      }

      return a.name.localeCompare(b.name, "es");
    });
}

function normalizeSearchText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function searchFiles(
  query: string,
  currentPath: string = HOME_PATH,
): SearchResult[] {
  const results: SearchResult[] = [];

  const normalizedQuery = normalizeSearchText(query);

  if (!normalizedQuery) return [];

  const directory = getDirectoryByPath(currentPath);

  if (!directory) return [];

  function searchDirectory(directory: DirectoryNode, path: string) {
    for (const node of directory.children) {
      if (node.hidden) continue;

      const nodePath = joinPath(path, node.name);

      const normalizedName = normalizeSearchText(node.name);

      if (normalizedName.includes(normalizedQuery)) {
        results.push({
          node,
          path: nodePath,
          parentPath: path,
        });
      }

      if (node.type === "directory") {
        searchDirectory(node, nodePath);
      }
    }
  }

  searchDirectory(directory, currentPath);

  return results;
}