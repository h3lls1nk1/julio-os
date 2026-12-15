import type { ProjectCategory, ProjectStatus } from "../types/project";

import { loadProjects } from "../utils/projectLoader";

export const projectCategories: Record<ProjectCategory, string> = {
  development: "Desarrollo",
  cybersecurity: "Ciberseguridad",
  ai: "Inteligencia Artificial",
  systems: "Sistemas",
};

export const projectStatuses: Record<ProjectStatus, string> = {
  completed: "Finalizado",
  "in-progress": "En desarrollo",
  maintenance: "En mantenimiento",
  archived: "Archivado",
};

export const projects = loadProjects();
