import type { OutputSegment, CommandResult } from "../types";

import { commandGroups, findCommand } from "../commands";

const builtins = [
  {
    name: "help",
    description: "Muestra la ayuda disponible.",
    usage: "help [comando]",
  },
  {
    name: "history",
    description: "Muestra el historial de comandos.",
    usage: "history",
  },
  {
    name: "clear",
    description: "Limpia la terminal.",
    usage: "clear",
  },
  {
    name: "exit",
    description: "Cierra la terminal.",
    usage: "exit",
  },
];

export function generateHelp(commandName?: string): CommandResult {
  if (commandName) {
    const command =
      findCommand(commandName) ??
      builtins.find((item) => item.name === commandName);

    if (!command) {
      return {
        output: `help: ${commandName}: comando desconocido`,
        type: "error",
      };
    }

    return {
      output: [
        {
          text: `${command.name}\n\n`,
          type: "success",
          bold: true,
        },
        {
          text: `${command.description}\n\n`,
        },
        {
          text: `Uso: ${command.usage}`,
          type: "info",
        },
      ],
    };
  }

  const output: OutputSegment[] = [
    {
      text: "JulioOS — Comandos disponibles\n\n",
      type: "success",
      bold: true,
    },
  ];

  const groups = [
    ...commandGroups,
    {
      name: "Terminal",
      commands: builtins,
    },
  ];

  groups.forEach((group) => {
    output.push({
      text: `${group.name.toUpperCase()}\n`,
      type: "warning",
      bold: true,
    });

    group.commands.forEach((command) => {
      output.push({
        text: `  ${command.name.padEnd(16)}`,
        type: "info",
      });

      output.push({
        text: `${command.description}\n`,
      });
    });

    output.push({ text: "\n" });
  });

  output.push({
    text: "Utiliza TAB para autocompletar comandos y rutas.",
    type: "muted",
  });

  return { output };
}
