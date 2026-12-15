import type { TerminalCommand, OutputSegment } from "../types";

import { technologies } from "../../../data/technologies";

export const skillsCommand: TerminalCommand = {
  name: "skills",

  description: "Muestra mis conocimientos técnicos.",

  usage: "skills",

  execute: () => {
    const output: OutputSegment[] = [];

    output.push({
      text: "CONOCIMIENTOS TÉCNICOS\n\n",
      type: "success",
      bold: true,
    });

    technologies.forEach((group) => {
      output.push({
        text: `  ${group.name}\n`,
        type: "info",
        bold: true,
      });

      output.push({
        text: `  ${group.technologies.join(" · ")}\n\n`,
      });
    });

    return { output };
  },
};
