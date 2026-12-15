import type { TerminalCommand } from "../types";

import { whoamiCommand } from "./whoami";
import { dateCommand } from "./date";
import { echoCommand } from "./echo";
import { pwdCommand } from "./pwd";
import { lsCommand } from "./ls";
import { cdCommand } from "./cd";
import { catCommand } from "./cat";
import { treeCommand } from "./tree";

export const commands: TerminalCommand[] = [
  whoamiCommand,
  dateCommand,
  echoCommand,
  pwdCommand,
  lsCommand,
  cdCommand,
  catCommand,
  treeCommand,
];

export const findCommand = (name: string) => {
  return commands.find((command) => command.name === name);
};
