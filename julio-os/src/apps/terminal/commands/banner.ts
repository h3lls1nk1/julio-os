import type { TerminalCommand } from "../types";

import { system } from "../../../config/system";

export const bannerCommand: TerminalCommand = {
  name: "banner",
  description: "Muestra el logotipo del sistema.",
  usage: "banner",

  execute: () => ({
    output: [
      {
        text: [
          "     ██╗██╗   ██╗██╗     ██╗ ██████╗ ",
          "     ██║██║   ██║██║     ██║██╔═══██╗",
          "     ██║██║   ██║██║     ██║██║   ██║",
          "██   ██║██║   ██║██║     ██║██║   ██║",
          "╚█████╔╝╚██████╔╝███████╗██║╚██████╔╝",
          " ╚════╝  ╚═════╝ ╚══════╝╚═╝ ╚═════╝ ",
          "",
        ].join("\n"),

        type: "success",
        bold: true,
      },
      {
        text: `        JulioOS v${system.version}\n`,
        type: "info",
      },
      {
        text: "     Built with React & TypeScript\n",
        type: "muted",
      },
    ],
  }),
};
