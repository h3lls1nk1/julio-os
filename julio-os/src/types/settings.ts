export type ThemeMode = "light" | "dark" | "system";

export type AccentColor = "green" | "blue" | "purple" | "orange" | "red";

export type TextSize = "normal" | "large" | "extra-large";

export type SettingsSection =
  | "appearance"
  | "wallpaper"
  | "desktop"
  | "accessibility"
  | "about"
  | "system";

export interface SystemSettings {
  theme: ThemeMode;

  accentColor: AccentColor;

  wallpaper: string;

  autoHideDock: boolean;

  showDesktopIcons: boolean;

  showWelcomeOnStartup: boolean;

  windowAnimations: boolean;

  reducedMotion: boolean;

  highContrast: boolean;

  textSize: TextSize;
}
