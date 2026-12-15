import { House, FlaskConical, Server, NotebookPen, Files } from "lucide-react";

import type { SecuritySection } from "../types/security";
import { writeups } from "../data/writeups";

export const securitySections: SecuritySection[] = [
  {
    id: "overview",
    name: "Resumen",
    description: "Presentación y áreas de interés en ciberseguridad.",
    icon: House,
  },

  {
    id: "labs",
    name: "Laboratorios",
    description: "Prácticas, investigaciones y proyectos de seguridad.",
    icon: FlaskConical,
  },

  {
    id: "homelab",
    name: "Homelab",
    description: "Mi infraestructura personal y entorno de experimentación.",
    icon: Server,
  },

  {
    id: "writeups",
    name: "Writeups",
    description: "Resolución documentada de retos de ciberseguridad.",
    icon: NotebookPen,
    comingSoon: writeups.length === 0,
  },

  {
    id: "reports",
    name: "Informes",
    description: "Documentación técnica e informes de seguridad.",
    icon: Files,
  },
];
