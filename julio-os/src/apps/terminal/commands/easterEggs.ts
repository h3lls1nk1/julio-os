import type { TerminalCommand } from "../types";

import { bannerCommand } from "./banner";

export const easterEggs: TerminalCommand[] = [
    bannerCommand,
    
  {
    name: "sudo",
    description: "Permisos de administrador.",
    usage: "sudo [comando]",

    execute: (args) => {
      if (args.join(" ") === "rm -rf /") {
        return {
          output: [
            {
              text: "ERROR CRÍTICO\n\n",
              type: "error",
              bold: true,
            },
            {
              text: "Intentando eliminar JulioOS...\n",
              type: "warning",
            },
            {
              text: "Operación cancelada.\n\n",
              type: "success",
            },
            {
              text: "Me ha llevado demasiado tiempo hacerlo.\n",
            },
          ],
        };
      }

      return {
        output: [
          {
            text: "Permission denied.\n",
            type: "error",
            bold: true,
          },
          {
            text: "Nice try, pero aquí mando yo.",
            type: "muted",
          },
        ],
      };
    },
  },

  {
    name: "hack",
    description: "Acceso extraordinario.",
    usage: "hack",

    execute: () => ({
      output: [
        {
          text: "[✓] Localizando objetivo...\n",
          type: "success",
        },
        {
          text: "[✓] Iniciando secuencia cinematográfica...\n",
          type: "success",
        },
        {
          text: "[✗] Presupuesto insuficiente para efectos especiales.\n\n",
          type: "error",
        },
        {
          text: 'Prueba con "skills". Es más útil.',
          type: "warning",
        },
      ],
    }),
  },

  {
    name: "coffee",
    description: "Preparar café.",
    usage: "coffee",

    execute: () => ({
      output: [
        {
          text: [
            "       ( (",
            "        ) )",
            "      ........",
            "      |      |]",
            "      \\      /",
            "       ------",
            "",
          ].join("\n"),
          type: "warning",
        },
        {
          text: "Café preparado. Productividad +25%.",
          type: "success",
        },
      ],
    }),
  },

  {
    name: "42",
    description: "La respuesta.",
    usage: "42",

    execute: () => ({
      output: "La respuesta a la vida, el universo y todo lo demás.",
      type: "accent",
    }),
  },

  {
    name: "matrix",
    description: "Despertar.",
    usage: "matrix",

    execute: () => ({
      output: [
        {
          text: "Wake up, Neo...\n",
          type: "success",
          bold: true,
        },
        {
          text: "The Matrix has you...\n",
          type: "success",
        },
        {
          text: "Follow the white rabbit.",
          type: "success",
        },
      ],
    }),
  },

  {
    name: "secret",
    description: "Mensaje oculto.",
    usage: "secret",

    execute: () => ({
      output: [
        {
          text: "★ SECRETO DESBLOQUEADO ★\n\n",
          type: "warning",
          bold: true,
        },
        {
          text: "Veo que también tienes curiosidad por saber\n",
        },
        {
          text: "cómo funcionan las cosas por dentro.\n\n",
        },
        {
          text: "Probablemente nos llevaríamos bien.\n\n",
          type: "success",
        },
        {
          text: 'Ejecuta "contact" y hablamos.',
          type: "info",
        },
      ],
    }),
  },
];
