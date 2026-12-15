import type { TerminalCommand, OutputSegment } from "../types";

import { profile } from "../../../data/profile";

import experience from "../../../content/personal/experience.md?raw";

import education from "../../../content/personal/education.md?raw";

export const experienceCommand: TerminalCommand = {
  name: "experience",

  description: "Muestra mi experiencia profesional.",

  usage: "experience",

  execute: () => ({
    output: experience,
  }),
};

export const educationCommand: TerminalCommand = {
  name: "education",

  description: "Muestra mi formación académica.",

  usage: "education",

  execute: () => ({
    output: education,
  }),
};

export const socialsCommand: TerminalCommand = {
  name: "socials",

  description: "Muestra mis datos de contacto.",

  usage: "socials",

  execute: () => {
    const output: OutputSegment[] = [
      {
        text: "CONTACTO\n\n",
        type: "success",
        bold: true,
      },
    ];

    const links = [
      ["Email", profile.email],
      ["GitHub", profile.github],
      ["LinkedIn", profile.linkedin],
    ];

    links.forEach(([label, value]) => {
      if (!value) return;

      output.push({
        text: `${label.padEnd(12)} `,
        type: "info",
        bold: true,
      });

      output.push({
        text: `${value}\n`,
      });
    });

    if (output.length === 1) {
      output.push({
        text: "Datos de contacto pendientes de configurar.",
        type: "muted",
      });
    }

    return { output };
  },
};

function createLinkCommand(
  name: string,
  description: string,
  url: string,
): TerminalCommand {
  return {
    name,
    description,
    usage: name,

    execute: () => {
      if (!url) {
        return {
          output: `${name}: enlace no configurado`,
          type: "error",
        };
      }

      window.open(url, "_blank", "noopener,noreferrer");

      return {
        output: `Abriendo ${url}`,
        type: "info",
      };
    },
  };
}

export const githubCommand = createLinkCommand(
  "github",
  "Abre mi perfil de GitHub.",
  profile.github,
);

export const linkedinCommand = createLinkCommand(
  "linkedin",
  "Abre mi perfil de LinkedIn.",
  profile.linkedin,
);
