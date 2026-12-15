import type { FileNode } from "../../types/filesystem";

export type OutputType =
  | "normal"
  | "error"
  | "success"
  | "info"
  | "warning"
  | "muted"
  | "accent";

export interface OutputSegment {
  text: string;
  type?: OutputType;
  bold?: boolean;
}

export type TerminalOutput = string | OutputSegment[];

export interface TerminalEntry {
  id: string;
  command: string;
  path: string;
  output: TerminalOutput;
  type: OutputType;
}

export interface CommandResult {
  output: TerminalOutput;
  type?: OutputType;
}

export interface CommandContext {
  currentPath: string;
  previousPath: string;
  history: string[];

  changeDirectory: (path: string) => void;

  openFile: (file: FileNode) => void;
  openDirectory: (path: string) => void;
  launchApp: (appId: string) => void;

  applicationCount: number;
}

export interface TerminalCommand {
  name: string;
  description: string;
  usage: string;

  execute: (args: string[], context: CommandContext) => CommandResult;
}
