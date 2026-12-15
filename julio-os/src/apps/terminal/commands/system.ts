import type { TerminalCommand } from "../types";

import { system } from "../../../config/system";
import { getUptime } from "../../../utils/uptime";

export const hostnameCommand: TerminalCommand = {
  name: "hostname",

  description: "Muestra el nombre del sistema.",

  usage: "hostname",

  execute: () => ({
    output: system.hostname,
  }),
};

export const uptimeCommand: TerminalCommand = {
  name: "uptime",

  description: "Muestra el tiempo de actividad del sistema.",

  usage: "uptime",

  execute: () => ({
    output: `JulioOS activo durante ${getUptime()}`,
    type: "success",
  }),
};

export const unameCommand: TerminalCommand = {
  name: "uname",

  description: "Muestra información del sistema.",

  usage: "uname [-a | -r | -m]",

  execute: (args) => {
    switch (args[0]) {
      case "-a":
        return {
          output: [
            system.name,
            system.hostname,
            system.version,
            system.kernel,
            system.architecture,
          ].join(" "),
        };

      case "-r":
        return {
          output: system.version,
        };

      case "-m":
        return {
          output: system.architecture,
        };

      case undefined:
        return {
          output: system.name,
        };

      default:
        return {
          output: "uname: opción no reconocida",
          type: "error",
        };
    }
  },
};

export const rebootCommand: TerminalCommand = {
  name: "reboot",

  description: "Reinicia el escritorio JulioOS.",

  usage: "reboot",

  execute: () => {
    window.setTimeout(() => {
      window.location.reload();
    }, 1200);

    return {
      output: [
        {
          text: "Reiniciando JulioOS...\n",
          type: "warning",
          bold: true,
        },
        {
          text: "Hasta pronto.",
          type: "muted",
        },
      ],
    };
  },
};
