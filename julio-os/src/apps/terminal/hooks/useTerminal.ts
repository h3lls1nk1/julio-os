import { useState } from "react";

import type { KeyboardEvent } from "react";

import type { TerminalEntry, CommandResult } from "../types";

import { findCommand } from "../commands";

import { parseCommand } from "../utils/parseCommand";

import { HOME_PATH } from "../../../utils/filesystem";

import { useWindowStore } from "../../../stores/windowStore";

import { autocomplete } from "../utils/autocomplete";

import { useFileOpener } from "../../../hooks/useFileOpener";
import { useDirectoryOpener } from "../../../hooks/useDirectoryOpener";
import { useAppLauncher } from "../../../hooks/useAppLauncher";

export function useTerminal(windowId: string) {
  const [input, setInput] = useState("");

  const [entries, setEntries] = useState<TerminalEntry[]>([]);

  const [history, setHistory] = useState<string[]>([]);

  const [historyIndex, setHistoryIndex] = useState(-1);

  const [draft, setDraft] = useState("");

  const [currentPath, setCurrentPath] = useState(HOME_PATH);

  const [previousPath, setPreviousPath] = useState(HOME_PATH);

  const [showWelcome, setShowWelcome] = useState(true);

  const closeWindow = useWindowStore((state) => state.closeWindow);

  const { openFile } = useFileOpener();
  const { openDirectory } = useDirectoryOpener();
  const { launchApp } = useAppLauncher();

  const clearTerminal = () => {
    setEntries([]);
    setShowWelcome(false);
  };

  const changeDirectory = (path: string) => {
    setPreviousPath(currentPath);
    setCurrentPath(path);
  };

  const executeCommand = () => {
    const rawInput = input.trim();

    if (!rawInput) return;

    const { command, args } = parseCommand(rawInput);

    const updatedHistory = [...history, rawInput];

    setHistory(updatedHistory);
    setHistoryIndex(-1);
    setInput("");
    setDraft("");

    if (command === "clear") {
      clearTerminal();
      return;
    }

    if (command === "exit") {
      closeWindow(windowId);
      return;
    }

    let result: CommandResult;

    if (command === "help") {
      if (args.length > 0) {
        const selectedCommand = findCommand(args[0]);

        if (selectedCommand) {
          result = {
            output: [
              selectedCommand.name,
              "",
              selectedCommand.description,
              "",
              `Uso: ${selectedCommand.usage}`,
            ].join("\n"),

            type: "info",
          };
        } else {
          result = {
            output: `help: ${args[0]}: ayuda no disponible`,
            type: "error",
          };
        }
      } else {
        result = {
          output: [
            "JulioOS — Comandos disponibles",
            "",
            "SISTEMA",
            "  whoami      Información del usuario",
            "  date        Fecha y hora",
            "  echo        Mostrar texto",
            "  history     Historial de comandos",
            "  clear       Limpiar terminal",
            "  exit        Cerrar terminal",
            "",
            "SISTEMA DE ARCHIVOS",
            "  pwd         Directorio actual",
            "  ls          Listar archivos",
            "  cd          Cambiar directorio",
            "  cat         Leer archivos",
            "  tree        Árbol de directorios",
            "  open        Abrir archivo o directorio",
            "",
            "APLICACIONES",
            "  projects    Proyectos",
            "  explorer    Explorador de archivos",
            "  about       Sobre mí",
            "  contact     Contacto",
            "  security    Ciberseguridad",
            "  settings    Configuración",
            "  welcome     Bienvenida",
            "  cv          Currículum",
            "",
            "AYUDA",
            "  help        Mostrar esta ayuda",
            "  help [cmd]  Consultar un comando registrado",
            "",
            "Utiliza TAB para autocompletar.",
          ].join("\n"),

          type: "info",
        };
      }
    } else if (command === "history") {
      result = {
        output: updatedHistory
          .map((item, index) => `${String(index + 1).padStart(4)}  ${item}`)
          .join("\n"),
      };
    } else {
      const selectedCommand = findCommand(command);

      if (!selectedCommand) {
        result = {
          output: `julioOS: ${command}: comando no encontrado`,
          type: "error",
        };
      } else {
        result = selectedCommand.execute(args, {
          currentPath,
          previousPath,
          history: updatedHistory,
          changeDirectory,
          openFile,
          openDirectory,
          launchApp,
        });
      }
    }

    const entry: TerminalEntry = {
      id: crypto.randomUUID(),
      command: rawInput,
      path: currentPath,
      output: result.output,
      type: result.type ?? "normal",
    };

    setEntries((previous) => [...previous, entry]);
  };

  const handleAutocomplete = () => {
    const result = autocomplete(input, currentPath);

    setInput(result.value);

    if (result.suggestions.length > 0) {
      const entry: TerminalEntry = {
        id: crypto.randomUUID(),
        command: input,
        path: currentPath,

        output: result.suggestions.join("    "),

        type: "info",
      };

      setEntries((previous) => [...previous, entry]);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;

    if (event.key === "Tab" && !event.shiftKey) {
      event.preventDefault();

      const cursorPosition = event.currentTarget.selectionStart;

      if (cursorPosition === input.length) {
        handleAutocomplete();
      }

      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      executeCommand();
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      if (history.length === 0) return;

      if (historyIndex === -1) {
        setDraft(input);
      }

      const nextIndex =
        historyIndex === -1
          ? history.length - 1
          : Math.max(0, historyIndex - 1);

      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);

      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      if (historyIndex === -1) return;

      if (historyIndex >= history.length - 1) {
        setHistoryIndex(-1);
        setInput(draft);
        return;
      }

      const nextIndex = historyIndex + 1;

      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);

      return;
    }

    if (event.ctrlKey && event.key.toLowerCase() === "l") {
      event.preventDefault();
      clearTerminal();
    }

    if (event.ctrlKey && event.key.toLowerCase() === "c") {
      const selection = window.getSelection()?.toString();

      if (
        !selection &&
        event.currentTarget.selectionStart === event.currentTarget.selectionEnd
      ) {
        event.preventDefault();
        setInput("");
        setHistoryIndex(-1);
        setDraft("");
      }
    }
  };

  return {
    input,
    setInput,
    entries,
    currentPath,
    showWelcome,
    handleKeyDown,
  };
}
