import type { TerminalCommand } from "../types";

export const pwdCommand: TerminalCommand = {
  name: "pwd",

  description: "Muestra la ruta del directorio actual.",

  usage: "pwd",

  execute: (_, context) => ({
    output: context.currentPath,
  }),
};
