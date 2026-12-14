import { applications } from "../config/applications";
import { useWindowStore } from "../stores/windowStore";

export function useAppLauncher() {
  const launchApp = (appId: string) => {
    const app = applications.find((application) => application.id === appId);

    if (!app) return;

    const { windows, openWindow, restoreWindow, focusWindow } =
      useWindowStore.getState();

    const existingWindow = windows
      .filter((window) => window.appId === appId)
      .sort((a, b) => b.zIndex - a.zIndex)[0];

    if (!existingWindow) {
      openWindow(app);
      return;
    }

    if (existingWindow.isMinimized) {
      restoreWindow(existingWindow.id);
      return;
    }

    focusWindow(existingWindow.id);
  };

  return { launchApp };
}
