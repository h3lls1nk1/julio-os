import { create } from "zustand";

import { persist } from "zustand/middleware";

import type { SystemSettings } from "../types/settings";

export const defaultSettings: SystemSettings = {
  theme: "light",

  accentColor: "green",

  wallpaper: "galicia-day",

  autoHideDock: true,

  showDesktopIcons: true,

  showWelcomeOnStartup: true,

  windowAnimations: true,

  reducedMotion: false,

  highContrast: false,

  textSize: "normal",
};

interface SettingsStore {
  settings: SystemSettings;

  updateSetting: <K extends keyof SystemSettings>(
    key: K,
    value: SystemSettings[K],
  ) => void;

  resetSettings: () => void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      settings: { ...defaultSettings },

      updateSetting: (key, value) =>
        set((state) => ({
          settings: {
            ...state.settings,
            [key]: value,
          },
        })),

      resetSettings: () =>
        set({
          settings: { ...defaultSettings },
        }),
    }),

    {
      name: "julio-os-settings",

      version: 1,

      partialize: (state) => ({
        settings: state.settings,
      }),

      merge: (persistedState, currentState) => {
        const saved = persistedState as Partial<SettingsStore> | undefined;

        return {
          ...currentState,

          settings: {
            ...defaultSettings,
            ...saved?.settings,
          },
        };
      },
    },
  ),
);
