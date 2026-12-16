import { useSettingsStore } from "../../../stores/settingsStore";
import { themeOptions, accentColors } from "../../../config/themes";
import type { TerminalCommand, OutputSegment } from "../types";

import { system } from "../../../config/system";
import { profile } from "../../../data/profile";
import { projects } from "../../../data/projects";
import { getUptime } from "../../../utils/uptime";

const logo = [
  "                         ",
  "      ██╗ ██████╗        ",
  "      ██║██╔═══██╗       ",
  "      ██║██║   ██║       ",
  " ██   ██║██║   ██║       ",
  " ╚█████╔╝╚██████╔╝       ",
  "  ╚════╝  ╚═════╝        ",
  "                         ",
  "     J U L I O O S       ",
  "                         ",
];

export const neofetchCommand: TerminalCommand = {
  name: "neofetch",

  description: "Muestra información de JulioOS y su propietario.",

  usage: "neofetch",

  execute: (_, context) => {
    const output: OutputSegment[] = [];

    const { theme, accentColor } = useSettingsStore.getState().settings;
    const mode = themeOptions.find((entry) => entry.id === theme)?.label;
    const information = [
      ["OS", `${system.name} ${system.version}`],
      ["Host", system.hostname],
      ["Kernel", system.kernel],
      ["Uptime", getUptime()],
      ["Shell", system.shell],
      ["Desktop", system.desktop],
      ["WM", system.windowManager],
      ["Theme", `${mode} · ${accentColors[accentColor]?.label}`],
      ["Terminal", system.terminal],
      ["Usuario", profile.fullName],
      ["Ubicación", profile.location],
      ["Proyectos", String(projects.length)],
      ["Aplicaciones", String(context.applicationCount)],
    ];

    const logoWidth = 27;

    output.push({
      text: " ".repeat(logoWidth) + `${system.username}@${system.hostname}\n`,
      type: "success",
      bold: true,
    });

    output.push({
      text: " ".repeat(logoWidth) + "────────────────────────────\n",
      type: "muted",
    });

    information.forEach(([label, value], index) => {
      output.push({
        text: (logo[index] ?? "").padEnd(logoWidth),
        type: index < 5 ? "success" : "info",
        bold: true,
      });

      output.push({
        text: `${label}: `,
        type: "success",
        bold: true,
      });

      output.push({
        text: `${value}\n`,
      });
    });

    output.push({
      text: "\n" + " ".repeat(logoWidth),
    });

    const colors = [
      "error",
      "success",
      "warning",
      "info",
      "accent",
      "normal",
    ] as const;

    colors.forEach((color) => {
      output.push({
        text: "███",
        type: color,
      });
    });

    return { output };
  },
};
