import { useSyncExternalStore } from "react";

import type { CSSProperties } from "react";

import { useSettingsStore } from "../stores/settingsStore";

import { accentColors, type ResolvedTheme } from "../config/themes";

const darkModeQuery = "(prefers-color-scheme: dark)";

function subscribeToSystemTheme(callback: () => void) {
  const mediaQuery = window.matchMedia(darkModeQuery);

  mediaQuery.addEventListener("change", callback);

  return () => {
    mediaQuery.removeEventListener("change", callback);
  };
}

function getSystemTheme(): ResolvedTheme {
  return window.matchMedia(darkModeQuery).matches ? "dark" : "light";
}

interface DesktopStyles extends CSSProperties {
  "--color-primary": string;
  "--color-primary-hover": string;
}

export function useSystemSettings() {
  const theme = useSettingsStore((state) => state.settings.theme);

  const accentColor = useSettingsStore((state) => state.settings.accentColor);

  const systemTheme = useSyncExternalStore(
    subscribeToSystemTheme,
    getSystemTheme,
  );

  const resolvedTheme: ResolvedTheme = theme === "system" ? systemTheme : theme;

  const accent = accentColors[accentColor] ?? accentColors.green;

  const isDark = resolvedTheme === "dark";

  const desktopStyles: DesktopStyles = {
    "--color-primary": isDark ? accent.dark : accent.light,

    "--color-primary-hover": isDark ? accent.darkHover : accent.lightHover,
  };

  return {
    resolvedTheme,
    desktopStyles,
    isDark,
  };
}
