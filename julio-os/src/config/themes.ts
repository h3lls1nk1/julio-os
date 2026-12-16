import type { ThemeMode, AccentColor } from "../types/settings";

export type ResolvedTheme = "light" | "dark";

interface AccentDefinition {
  label: string;
  preview: string;
  light: string;
  lightHover: string;
  dark: string;
  darkHover: string;
}

export const themeOptions: {
  id: ThemeMode;
  label: string;
}[] = [
  {
    id: "light",
    label: "Claro",
  },
  {
    id: "dark",
    label: "Oscuro",
  },
  {
    id: "system",
    label: "Sistema",
  },
];

export const accentColors: Record<AccentColor, AccentDefinition> = {
  green: {
    label: "Verde",
    preview: "#47852c",
    light: "#294f13",
    lightHover: "#38691c",
    dark: "#a3d680",
    darkHover: "#b7e498",
  },

  blue: {
    label: "Azul",
    preview: "#3984db",
    light: "#225b91",
    lightHover: "#286da9",
    dark: "#8abff5",
    darkHover: "#a6d0fa",
  },

  purple: {
    label: "Morado",
    preview: "#9854cc",
    light: "#704397",
    lightHover: "#8450ae",
    dark: "#cba6ed",
    darkHover: "#dabcf5",
  },

  orange: {
    label: "Naranja",
    preview: "#e88a27",
    light: "#a44b12",
    lightHover: "#b95617",
    dark: "#ffb477",
    darkHover: "#ffc695",
  },

  red: {
    label: "Rojo",
    preview: "#db5054",
    light: "#a43236",
    lightHover: "#ba3b40",
    dark: "#ff9498",
    darkHover: "#ffadb0",
  },
};
