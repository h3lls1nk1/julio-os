import {
  Terminal,
  Folder,
  CodeXml,
  Shield,
  UserRound,
  Settings,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export interface Application {
  id: string;
  name: string;
  icon: LucideIcon;
}

export const applications: Application[] = [
  {
    id: "terminal",
    name: "Terminal",
    icon: Terminal,
  },
  {
    id: "explorer",
    name: "Explorador de archivos",
    icon: Folder,
  },
  {
    id: "projects",
    name: "Proyectos",
    icon: CodeXml,
  },
  {
    id: "cybersecurity",
    name: "Ciberseguridad",
    icon: Shield,
  },
  {
    id: "about",
    name: "Sobre mí",
    icon: UserRound,
  },
  {
    id: "settings",
    name: "Configuración",
    icon: Settings,
  },
];
