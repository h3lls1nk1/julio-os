import type { TerminalCommand } from "../types";

import { HOME_PATH, getNodeByPath } from "../../../utils/filesystem";

import { resolvePath } from "../utils/resolvePath";

export const cdCommand: TerminalCommand = {
  name: "cd",

  description: "Cambia el directorio actual.",

  usage: "cd [directorio]",

  execute: (args, context) => {
    if (args.length > 1) {
      return {
        output: "cd: demasiados argumentos",
        type: "error",
      };
    }

    const target = args[0] ?? HOME_PATH;

    const path =
      target === "-"
        ? context.previousPath
        : resolvePath(context.currentPath, target);

    const node = getNodeByPath(path);

    if (!node) {
      return {
        output: `cd: ${target}: no existe el directorio`,
        type: "error",
      };
    }

    if (node.type !== "directory") {
      return {
        output: `cd: ${target}: no es un directorio`,
        type: "error",
      };
    }

    context.changeDirectory(path);

    return {
      output: target === "-" ? path : "",
    };
  },
};
