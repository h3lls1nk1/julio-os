import type { TerminalCommand } from "../types";

import { getNodeByPath, listDirectory } from "../../../utils/filesystem";

import { resolvePath } from "../utils/resolvePath";

export const lsCommand: TerminalCommand = {
  name: "ls",

  description: "Lista archivos y directorios.",

  usage: "ls [-la] [directorio]",

  execute: (args, context) => {
    const flags = args.filter((arg) => arg.startsWith("-"));

    const paths = args.filter((arg) => !arg.startsWith("-"));

    if (flags.some((flag) => !/^-[la]+$/.test(flag))) {
      return {
        output: "ls: opción no reconocida",
        type: "error",
      };
    }

    if (paths.length > 1) {
      return {
        output: "ls: indica una única ruta",
        type: "error",
      };
    }

    const detailed = flags.some((flag) => flag.includes("l"));

    const showHidden = flags.some((flag) => flag.includes("a"));

    const path =
      paths.length > 0
        ? resolvePath(context.currentPath, paths[0])
        : context.currentPath;

    const node = getNodeByPath(path);

    if (!node) {
      return {
        output: `ls: ${path}: no existe el archivo o directorio`,
        type: "error",
      };
    }

    const items =
      node.type === "directory" ? listDirectory(path, showHidden) : [node];

    if (items.length === 0) {
      return {
        output: "",
      };
    }

    if (detailed) {
      const output = items.map((item) => {
        const isDirectory = item.type === "directory";

        const permissions = isDirectory ? "dr-xr-xr-x" : "-r--r--r--";

        const owner = "julio";

        const size = isDirectory ? "—" : (item.size?.toString() ?? "—");

        const modified = item.modifiedAt ?? "—";

        const name = isDirectory ? `${item.name}/` : item.name;

        return [
          permissions,
          owner.padEnd(8),
          size.padStart(6),
          modified.padEnd(12),
          name,
        ].join("  ");
      });

      return {
        output: output.join("\n"),
      };
    }

    return {
      output: items
        .map((item) =>
          item.type === "directory" ? `${item.name}/` : item.name,
        )
        .join("    "),

      type: "info",
    };
  },
};
