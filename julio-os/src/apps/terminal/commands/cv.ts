import type { TerminalCommand } from "../types";

import { HOME_PATH, getNodeByPath } from "../../../utils/filesystem";

export const cvCommand: TerminalCommand = {
  name: "cv",

  description: "Abre mi currículum profesional.",

  usage: "cv",

  execute: (args, context) => {
    if (args.length > 0) {
      return {
        output: "Uso: cv",
        type: "error",
      };
    }

    const file = getNodeByPath(`${HOME_PATH}/Documentos/Curriculum.pdf`);

    if (!file || file.type !== "file") {
      return {
        output: "No se ha encontrado el currículum.",
        type: "error",
      };
    }

    context.openFile(file);

    return {
      output: "Abriendo currículum profesional...",
      type: "success",
    };
  },
};
