import type { TerminalCommand } from "../types";

export const dateCommand: TerminalCommand = {
  name: "date",

  description: "Muestra la fecha y hora actuales.",

  usage: "date",

  execute: () => ({
    output: new Date().toLocaleString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }),
  }),
};
