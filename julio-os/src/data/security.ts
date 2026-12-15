import { loadSecurityLabs } from "../utils/securityLoader";

import type {
  SecurityCategory,
  SecurityEnvironment,
  SecurityLabStatus,
} from "../types/security";

export const securityLabs = loadSecurityLabs();

export const securityCategories: Record<SecurityCategory, string> = {
  "blue-team": "Blue Team",
  forensics: "Análisis forense",
  hardening: "Hardening",
};

export const securityEnvironments: Record<SecurityEnvironment, string> = {
  personal: "Proyecto personal",
  academic: "Proyecto académico",
  training: "Formación práctica",
};

export const securityStatuses: Record<SecurityLabStatus, string> = {
  completed: "Finalizado",
  "in-progress": "En desarrollo",
  archived: "Archivado",
};

export const featuredSecurityLabs = securityLabs.filter((lab) => lab.featured);

export function getLabsByCategory(category: SecurityCategory) {
  return securityLabs.filter((lab) => lab.category === category);
}

export function getSecurityLabById(id: string) {
  return securityLabs.find((lab) => lab.id === id);
}

export const securityReports = securityLabs.flatMap((lab) =>
  lab.reports.map((report) => ({
    ...report,
    labId: lab.id,
    labTitle: lab.title,
  })),
);
