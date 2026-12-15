import type { TerminalCommand } from "../types";

import type { DirectoryNode } from "../../../types/filesystem";

import { getDirectoryByPath } from "../../../utils/filesystem";

import { resolvePath } from "../utils/resolvePath";

export const treeCommand: TerminalCommand = {
  name: "tree",

  description: "Muestra el árbol de directorios.",

  usage: "tree [-L profundidad] [directorio]",

  execute: (args, context) => {
    let maxDepth = Infinity;
    let target: string | undefined;

    for (let i = 0; i < args.length; i++) {
      if (args[i] === "-L") {
        const depth = Number(args[i + 1]);

        if (!Number.isInteger(depth) || depth < 1) {
          return {
            output: "tree: profundidad no válida",
            type: "error",
          };
        }

        maxDepth = depth;
        i++;
        continue;
      }

      if (args[i].startsWith("-") || target !== undefined) {
        return {
          output: "Uso: tree [-L profundidad] [directorio]",
          type: "error",
        };
      }

      target = args[i];
    }

    const path = target
      ? resolvePath(context.currentPath, target)
      : context.currentPath;

    const directory = getDirectoryByPath(path);

    if (!directory) {
      return {
        output: `tree: ${path}: directorio inexistente`,
        type: "error",
      };
    }

    const lines: string[] = [directory.name];

    let directoryCount = 0;
    let fileCount = 0;

    function walk(directory: DirectoryNode, prefix: string, depth: number) {
      if (depth >= maxDepth) return;

      const children = directory.children
        .filter((child) => !child.hidden)
        .sort((a, b) => a.name.localeCompare(b.name, "es"));

      children.forEach((child, index) => {
        const isLast = index === children.length - 1;

        const connector = isLast ? "└── " : "├── ";

        lines.push(`${prefix}${connector}${child.name}`);

        if (child.type === "directory") {
          directoryCount++;

          const nextPrefix = prefix + (isLast ? "    " : "│   ");

          walk(child, nextPrefix, depth + 1);
        } else {
          fileCount++;
        }
      });
    }

    walk(directory, "", 0);

    lines.push("");

    lines.push(`${directoryCount} directorios, ${fileCount} archivos`);

    return {
      output: lines.join("\n"),
    };
  },
};
