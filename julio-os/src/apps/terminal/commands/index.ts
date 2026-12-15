import type { TerminalCommand } from "../types";

import { whoamiCommand } from "./whoami";
import { dateCommand } from "./date";
import { echoCommand } from "./echo";
import { pwdCommand } from "./pwd";

export const commands: TerminalCommand[] = [
  whoamiCommand,
  dateCommand,
  echoCommand,
  pwdCommand,
];

export const findCommand = (name: string) => {
  return commands.find((command) => command.name === name);
};
