import { applications } from "../config/applications";

import { useWindowStore } from "../stores/windowStore";
import { useExplorerStore } from "../stores/explorerStore";

import { getDirectoryByPath, normalizePath } from "../utils/filesystem";

export function useDirectoryOpener() {
  const openDirectory = (path: string) => {
    const normalizedPath = normalizePath(path);

    const directory = getDirectoryByPath(normalizedPath);

    if (!directory) {
      console.warn(`Directorio inexistente: ${normalizedPath}`);
      return;
    }

    const explorerApp = applications.find((app) => app.id === "explorer");

    if (!explorerApp) return;

    const { windows, openWindow, restoreWindow, focusWindow } =
      useWindowStore.getState();

    const existingWindow = windows
      .filter((window) => window.appId === "explorer")
      .sort((a, b) => b.zIndex - a.zIndex)[0];

    let windowId: string;

    if (existingWindow) {
      windowId = existingWindow.id;

      if (existingWindow.isMinimized) {
        restoreWindow(windowId);
      } else {
        focusWindow(windowId);
      }
    } else {
      windowId = openWindow(explorerApp);
    }

    useExplorerStore.getState().requestNavigation(windowId, normalizedPath);
  };

  return { openDirectory };
}
