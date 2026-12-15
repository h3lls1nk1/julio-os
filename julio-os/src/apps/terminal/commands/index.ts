import type { TerminalCommand } from "../types";

import { whoamiCommand } from "./whoami";
import { dateCommand } from "./date";
import { echoCommand } from "./echo";
import { pwdCommand } from "./pwd";

import { lsCommand } from "./ls";
import { cdCommand } from "./cd";
import { catCommand } from "./cat";
import { treeCommand } from "./tree";

import { openCommand } from "./open";
import { cvCommand } from "./cv";

import { applicationCommands } from "./applications";

export const commands: TerminalCommand[] = [
  whoamiCommand,
  dateCommand,
  echoCommand,
  pwdCommand,

  lsCommand,
  cdCommand,
  catCommand,
  treeCommand,

  openCommand,
  cvCommand,

  ...applicationCommands,
];

export const findCommand = (name: string) => {
  return commands.find((command) => command.name === name);
};
