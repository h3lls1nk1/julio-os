import type { TerminalCommand } from "../types";

import { getNodeByPath } from "../../../utils/filesystem";

import { resolvePath } from "../utils/resolvePath";

export const catCommand: TerminalCommand = {
  name: "cat",

  description: "Muestra el contenido de un archivo.",

  usage: "cat [archivo]",

  execute: (args, context) => {
    if (args.length === 0) {
      return {
        output: "Uso: cat [archivo]",
        type: "error",
      };
    }

    const outputs: string[] = [];

    for (const arg of args) {
      const path = resolvePath(context.currentPath, arg);

      const node = getNodeByPath(path);

      if (!node) {
        return {
          output: `cat: ${arg}: archivo inexistente`,
          type: "error",
        };
      }

      if (node.type === "directory") {
        return {
          output: `cat: ${arg}: es un directorio`,
          type: "error",
        };
      }

      if (!["markdown", "text"].includes(node.fileType)) {
        return {
          output: `cat: ${arg}: formato no compatible`,
          type: "error",
        };
      }

      outputs.push(node.content ?? "");
    }

    return {
      output: outputs.join("\n"),
    };
  },
};
