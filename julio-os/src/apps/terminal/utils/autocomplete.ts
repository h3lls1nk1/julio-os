import { commands } from "../commands";

import { listDirectory } from "../../../utils/filesystem";

import { resolvePath } from "./resolvePath";

export interface AutocompleteResult {
  value: string;
  suggestions: string[];
}

const builtinCommands = ["help", "history", "clear", "exit"];

const pathCommands = ["cd", "ls", "cat", "tree", "open"];

function getCommandNames(): string[] {
  return [
    ...new Set([
      ...commands.map((command) => command.name),
      ...builtinCommands,
    ]),
  ].sort();
}

function getCommonPrefix(values: string[]): string {
  if (values.length === 0) return "";

  let prefix = values[0];

  for (const value of values) {
    while (!value.startsWith(prefix)) {
      prefix = prefix.slice(0, -1);

      if (!prefix) return "";
    }
  }

  return prefix;
}

function formatPath(path: string): string {
  return /\s/.test(path) ? `"${path}"` : path;
}

function completeCommand(input: string): AutocompleteResult {
  const availableCommands = getCommandNames();

  const matches = availableCommands.filter((command) =>
    command.startsWith(input.toLowerCase()),
  );

  if (matches.length === 0) {
    return {
      value: input,
      suggestions: [],
    };
  }

  if (matches.length === 1) {
    return {
      value: `${matches[0]} `,
      suggestions: [],
    };
  }

  return {
    value: getCommonPrefix(matches),
    suggestions: matches,
  };
}

function completePath(
  input: string,
  currentPath: string,
  command: string,
): AutocompleteResult {
  const noMatches = {
    value: input,
    suggestions: [],
  };

  const argumentMatch = input.match(/(?:"[^"]*"?|'[^']*'?|[^\s"']+)$/);

  const rawArgument = argumentMatch?.[0] ?? "";

  const prefix = input.slice(0, input.length - rawArgument.length);

  const argument = rawArgument.replace(/^["']|["']$/g, "");

  if (argument.startsWith("-")) {
    return noMatches;
  }

  const lastSlash = argument.lastIndexOf("/");

  const directoryPart = lastSlash >= 0 ? argument.slice(0, lastSlash + 1) : "";

  const searchPart = lastSlash >= 0 ? argument.slice(lastSlash + 1) : argument;

  const directoryPath = directoryPart
    ? resolvePath(currentPath, directoryPart)
    : currentPath;

  const items = listDirectory(directoryPath);

  const matches = items.filter((item) => {
    if (["cd", "tree"].includes(command) && item.type !== "directory") {
      return false;
    }

    return item.name.toLowerCase().startsWith(searchPart.toLowerCase());
  });

  if (matches.length === 0) {
    return noMatches;
  }

  if (matches.length === 1) {
    const item = matches[0];

    const isDirectory = item.type === "directory";

    const completedPath = directoryPart + item.name + (isDirectory ? "/" : "");

    return {
      value: prefix + formatPath(completedPath) + (isDirectory ? "" : " "),

      suggestions: [],
    };
  }

  const suggestions = matches.map((item) =>
    item.type === "directory" ? `${item.name}/` : item.name,
  );

  const commonPrefix = getCommonPrefix(matches.map((item) => item.name));

  return {
    value:
      commonPrefix.length > searchPart.length
        ? prefix + formatPath(directoryPart + commonPrefix)
        : input,

    suggestions,
  };
}

export function autocomplete(
  input: string,
  currentPath: string,
): AutocompleteResult {
  const trimmedInput = input.trimStart();

  if (!trimmedInput.includes(" ")) {
    return completeCommand(trimmedInput);
  }

  const command = trimmedInput.split(/\s+/)[0].toLowerCase();

  if (pathCommands.includes(command)) {
    return completePath(trimmedInput, currentPath, command);
  }

  return {
    value: input,
    suggestions: [],
  };
}