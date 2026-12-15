import type { TerminalCommand } from "../types";

import { getNodeByPath } from "../../../utils/filesystem";

import { fileAssociations } from "../../../config/fileAssociations";

import { resolvePath } from "../utils/resolvePath";

export const openCommand: TerminalCommand = {
  name: "open",

  description: "Abre un archivo o directorio en el escritorio.",

  usage: "open [ruta]",

  execute: (args, context) => {
    if (args.length === 0) {
      return {
        output: "Uso: open [ruta]",
        type: "error",
      };
    }

    if (args.length > 1) {
      return {
        output: "open: demasiados argumentos",
        type: "error",
      };
    }

    const target = args[0];

    const path = resolvePath(context.currentPath, target);

    const node = getNodeByPath(path);

    if (!node) {
      return {
        output: `open: ${target}: archivo o directorio inexistente`,
        type: "error",
      };
    }

    if (node.type === "directory") {
      context.openDirectory(path);

      return {
        output: `Abriendo directorio: ${node.name}`,
        type: "info",
      };
    }

    if (!fileAssociations[node.fileType]) {
      return {
        output: `open: formato no compatible: ${node.fileType}`,
        type: "error",
      };
    }

    context.openFile(node);

    return {
      output: `Abriendo archivo: ${node.name}`,
      type: "info",
    };
  },
};
