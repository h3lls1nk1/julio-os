import { useSettingsStore } from "../stores/settingsStore";
import { useEffect } from "react";
import { applications } from "../config/applications";
import { useWindowStore } from "../stores/windowStore";

export function useAutoStart() {
  useEffect(() => {
    const { showWelcomeOnStartup } = useSettingsStore.getState().settings;
    const startupApps = applications.filter(
      (app) => app.autoStart && (app.id !== "welcome" || showWelcomeOnStartup),
    );

    startupApps.forEach((app) => {
      const { windows, openWindow } = useWindowStore.getState();

      const isOpen = windows.some((window) => window.appId === app.id);

      if (!isOpen) {
        openWindow(app);
      }
    });
  }, []);
}
