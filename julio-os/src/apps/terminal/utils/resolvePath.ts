import { HOME_PATH, normalizePath } from "../../../utils/filesystem";

export function resolvePath(currentPath: string, target: string): string {
  if (!target || target === "~") {
    return HOME_PATH;
  }

  if (target.startsWith("~/")) {
    return normalizePath(`${HOME_PATH}/${target.slice(2)}`);
  }

  if (target.startsWith("/")) {
    return normalizePath(target);
  }

  if (target === ".." && currentPath === HOME_PATH) {
    return HOME_PATH;
  }

  return normalizePath(`${currentPath}/${target}`);
}
