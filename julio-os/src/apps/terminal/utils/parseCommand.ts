export function parseCommand(input: string) {
  const tokens: string[] = [];

  let current = "";
  let quote: string | null = null;
  let escaped = false;
  let tokenStarted = false;

  for (const char of input.trim()) {
    if (escaped) {
      current += char;

      escaped = false;
      tokenStarted = true;

      continue;
    }

    if (char === "\\" && quote !== "'") {
      escaped = true;
      tokenStarted = true;

      continue;
    }

    if (quote) {
      if (char === quote) {
        quote = null;
      } else {
        current += char;
      }

      continue;
    }

    if (char === '"' || char === "'") {
      quote = char;
      tokenStarted = true;

      continue;
    }

    if (/\s/.test(char)) {
      if (tokenStarted) {
        tokens.push(current);

        current = "";
        tokenStarted = false;
      }

      continue;
    }

    current += char;
    tokenStarted = true;
  }

  if (escaped) {
    current += "\\";
  }

  if (tokenStarted) {
    tokens.push(current);
  }

  const [command = "", ...args] = tokens;

  return {
    command: command.toLowerCase(),
    args,
  };
}
