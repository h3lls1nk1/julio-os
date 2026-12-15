export function parseCommand(input: string) {
  const tokens = input.trim().match(/"[^"]*"|'[^']*'|[^\s]+/g) ?? [];

  const [command = "", ...args] = tokens;

  return {
    command: command.toLowerCase(),

    args: args.map((arg) => arg.replace(/^(['"])(.*)\1$/, "$2")),
  };
}
