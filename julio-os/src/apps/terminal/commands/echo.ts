import type { TerminalCommand } from "../types";

export const echoCommand: TerminalCommand = {
  name: "echo",

  description: "Muestra un texto en la terminal.",

  usage: "echo [texto]",

  execute: (args) => ({
    output: args.join(" "),
  }),
};
