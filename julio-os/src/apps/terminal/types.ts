export type OutputType = "normal" | "error" | "success" | "info";

export interface TerminalEntry {
  id: string;
  command: string;
  path: string;
  output: string;
  type: OutputType;
}

export interface CommandResult {
  output: string;
  type?: OutputType;
}

export interface CommandContext {
  currentPath: string;
  previousPath: string;
  history: string[];

  changeDirectory: (path: string) => void;
}
export interface TerminalCommand {
  name: string;
  description: string;
  usage: string;

  execute: (args: string[], context: CommandContext) => CommandResult;
}
