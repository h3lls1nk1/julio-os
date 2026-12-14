import type { FileNode } from "../types/filesystem";

import { applications } from "../config/applications";
import { fileAssociations } from "../config/fileAssociations";
import { useWindowStore } from "../stores/windowStore";

export function useFileOpener() {
  const openFile = (file: FileNode) => {
    const applicationId = fileAssociations[file.fileType];

    if (!applicationId) {
      console.warn(`No hay una aplicación asociada a ${file.fileType}`);

      return;
    }

    const application = applications.find((app) => app.id === applicationId);

    if (!application) return;

    const { windows, openWindow, restoreWindow, focusWindow } =
      useWindowStore.getState();

    const existingWindow = windows.find(
      (window) => window.appId === applicationId && window.file?.id === file.id,
    );

    if (existingWindow) {
      if (existingWindow.isMinimized) {
        restoreWindow(existingWindow.id);
      } else {
        focusWindow(existingWindow.id);
      }

      return;
    }

    openWindow(application, file);
  };

  return { openFile };
}
