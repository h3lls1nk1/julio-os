import type { TerminalCommand } from "../types";

function createAppCommand(
  name: string,
  appId: string,
  description: string,
): TerminalCommand {
  return {
    name,
    description,
    usage: name,

    execute: (args, context) => {
      if (args.length > 0) {
        return {
          output: `Uso: ${name}`,
          type: "error",
        };
      }

      context.launchApp(appId);

      return {
        output: "",
      };
    },
  };
}

export const applicationCommands: TerminalCommand[] = [
  createAppCommand("projects", "projects", "Abre el catálogo de proyectos."),

  createAppCommand("about", "about", "Abre la información personal."),

  createAppCommand("contact", "contact", "Abre la aplicación de contacto."),

  createAppCommand(
    "settings",
    "settings",
    "Abre la configuración del sistema.",
  ),

  createAppCommand("explorer", "explorer", "Abre el explorador de archivos."),

  createAppCommand("welcome", "welcome", "Abre la ventana de bienvenida."),

  createAppCommand(
    "security",
    "cybersecurity",
    "Abre la aplicación de ciberseguridad.",
  ),
];
