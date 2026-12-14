import type { DirectoryNode, FileSystemNode } from "../types/filesystem";

import { filesystem } from "../data/filesystem";

export const HOME_PATH = "/home/julio";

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