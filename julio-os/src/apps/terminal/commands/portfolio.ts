import type { TerminalCommand, OutputSegment } from "../types";

import { projects, projectCategories } from "../../../data/projects";

export const portfolioCommand: TerminalCommand = {
  name: "portfolio",

  description: "Lista mis proyectos personales.",

  usage: "portfolio",

  execute: () => {
    const output: OutputSegment[] = [];

    output.push({
      text: `PROYECTOS (${projects.length})\n\n`,
      type: "success",
      bold: true,
    });

    projects.forEach((project, index) => {
      const number = String(index + 1).padStart(2, "0");

      output.push({
        text: `[${number}] `,
        type: "muted",
      });

      output.push({
        text: project.name,
        type: "info",
        bold: true,
      });

      if (project.featured) {
        output.push({
          text: " ★",
          type: "warning",
        });
      }

      output.push({
        text: `\n     ${projectCategories[project.category]}\n`,
        type: "accent",
      });

      output.push({
        text: `     ${project.description}\n`,
      });

      output.push({
        text: `     ${project.technologies.join(" · ")}\n\n`,
        type: "muted",
      });
    });

    output.push({
      text: 'Ejecuta "projects" para abrir el catálogo gráfico.',
      type: "warning",
    });

    return { output };
  },
};
