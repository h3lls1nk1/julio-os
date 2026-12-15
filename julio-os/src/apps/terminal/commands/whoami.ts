import type { TerminalCommand } from "../types";

import { profile } from "../../../data/profile";

export const whoamiCommand: TerminalCommand = {
  name: "whoami",

  description: "Muestra información sobre el propietario del sistema.",

  usage: "whoami",

  execute: () => ({
    output: [profile.fullName, profile.role, profile.location].join("\n"),

    type: "success",
  }),
};
