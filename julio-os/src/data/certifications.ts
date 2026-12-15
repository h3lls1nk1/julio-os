import type { Certification } from "../types/profile";

export const certifications: Certification[] = [
  {
    id: "example-forensics",
    name: "Análisis forense digital",
    issuer: "Entidad de ejemplo",
    year: 2026,
    fileUrl: "/documents/certifications/example-forensics.pdf",
  },

  {
    id: "example-security",
    name: "Fundamentos de ciberseguridad",
    issuer: "Entidad de ejemplo",
    year: 2025,
    credentialUrl: "https://example.com",
  },

  {
    id: "nombre-certificado",
    name: "Nombre del certificado",
    issuer: "Entidad emisora",
    year: 2026,
    fileUrl: "/documents/certifications/nombre-certificado.pdf",
    credentialUrl: "https://example.com/verificacion",
  },
];
