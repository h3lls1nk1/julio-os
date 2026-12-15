import {
  House,
  FlaskConical,
  ShieldCheck,
  Fingerprint,
  Shield,
  Files,
} from "lucide-react";

import type { SecuritySection } from "../types/security";

export const securitySections: SecuritySection[] = [
  {
    id: "overview",
    name: "Resumen",
    description: "Presentación y áreas de trabajo en ciberseguridad.",
    icon: House,
  },

  {
    id: "labs",
    name: "Laboratorios",
    description: "Entornos de pruebas, investigaciones y casos prácticos.",
    icon: FlaskConical,
  },

  {
    id: "blue-team",
    name: "Blue Team",
    description:
      "Monitorización, detección y análisis de eventos de seguridad.",
    icon: ShieldCheck,
  },

  {
    id: "forensics",
    name: "Análisis forense",
    description:
      "Investigación de incidentes y análisis de evidencias digitales.",
    icon: Fingerprint,
  },

  {
    id: "hardening",
    name: "Hardening",
    description: "Bastionado de sistemas, servicios y contenedores.",
    icon: Shield,
  },

  {
    id: "reports",
    name: "Informes",
    description: "Documentación técnica e informes de seguridad.",
    icon: Files,
  },
];
