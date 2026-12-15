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

import { neofetchCommand } from "./neofetch";
import { skillsCommand } from "./skills";
import { portfolioCommand } from "./portfolio";

import { easterEggs } from "./easterEggs";

import {
  experienceCommand,
  educationCommand,
  socialsCommand,
  githubCommand,
  linkedinCommand,
} from "./personal";

import { hostnameCommand, uptimeCommand, unameCommand, rebootCommand } from "./system";

export const commandGroups = [
  {
    name: "Sistema",
    commands: [
      whoamiCommand,
      dateCommand,
      echoCommand,
      hostnameCommand,
      uptimeCommand,
      unameCommand,
      neofetchCommand,
      rebootCommand,
    ],
  },

  {
    name: "Sistema de archivos",
    commands: [
      pwdCommand,
      lsCommand,
      cdCommand,
      catCommand,
      treeCommand,
      openCommand,
    ],
  },

  {
    name: "Perfil profesional",
    commands: [
      skillsCommand,
      experienceCommand,
      educationCommand,
      portfolioCommand,
      socialsCommand,
      githubCommand,
      linkedinCommand,
      cvCommand,
    ],
  },

  {
    name: "Aplicaciones",
    commands: applicationCommands,
  },
];

export const commands: TerminalCommand[] = commandGroups.flatMap(
  (group) => group.commands,
);

export const findCommand = (name: string) => {
  return (
    commands.find((command) => command.name === name) ??
    easterEggs.find((command) => command.name === name)
  );
};
