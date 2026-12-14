import {
  Container,
  ShieldCheck,
  Shield,
  BrainCircuit,
  QrCode,
  Server,
  Monitor,
} from "lucide-react";

import type { Project, ProjectCategory, ProjectStatus } from "../types/project";

import dockerManagerReadme from "../content/projects/docker-manager/README.md?raw";

import vulnerabilityManagerReadme from "../content/projects/vulnerability-manager/README.md?raw";

import dockerHardeningReadme from "../content/projects/docker-hardening/README.md?raw";

import legalAiReadme from "../content/projects/legal-ai/README.md?raw";

import qrCibergalReadme from "../content/projects/qr-cibergal/README.md?raw";

import homelabReadme from "../content/projects/homelab/README.md?raw";

import julioOsReadme from "../content/projects/julio-os/README.md?raw";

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

export const projects: Project[] = [
  {
    id: "docker-manager",
    name: "Docker Manager",

    description:
      "Panel web para gestionar contenedores Docker, consultar registros y administrar servicios.",

    category: "development",

    icon: Container,

    technologies: ["React", "Python", "Docker SDK"],

    featured: true,

    readme: dockerManagerReadme,

    images: [],
  },

  {
    id: "vulnerability-manager",
    name: "Gestor de vulnerabilidades",

    description:
      "Plataforma para identificar, correlacionar y priorizar vulnerabilidades de activos informáticos.",

    category: "cybersecurity",

    icon: ShieldCheck,

    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "NVD",
      "EPSS",
    ],

    featured: true,

    readme: vulnerabilityManagerReadme,

    images: [],
  },

  {
    id: "docker-hardening",
    name: "Docker Hardening",

    description:
      "Bastionado y auditoría de seguridad de infraestructuras Docker siguiendo recomendaciones CIS.",

    category: "cybersecurity",

    icon: Shield,

    technologies: ["Docker", "Ubuntu", "Lynis", "Trivy", "Nginx"],

    featured: true,

    readme: dockerHardeningReadme,

    images: [],
  },

  {
    id: "legal-ai",
    name: "Legal AI",

    description:
      "Asistente de inteligencia artificial local para consultar legislación y documentación jurídica.",

    category: "ai",

    icon: BrainCircuit,

    technologies: ["Python", "Qdrant", "Ollama", "Qwen", "RAG"],

    featured: true,

    readme: legalAiReadme,

    images: [],
  },

  {
    id: "qr-cibergal",
    name: "QR CiberGal",

    description:
      "Plataforma de concienciación en ciberseguridad mediante campañas educativas con códigos QR.",

    category: "cybersecurity",

    icon: QrCode,

    technologies: ["FastAPI", "React", "SQLAlchemy", "Alembic", "Jinja2"],

    featured: false,

    readme: qrCibergalReadme,

    images: [],
  },

  {
    id: "homelab",
    name: "Homelab",

    description:
      "Laboratorio personal de servicios autoalojados, autenticación centralizada y monitorización.",

    category: "systems",

    icon: Server,

    technologies: ["Linux", "Docker", "Authentik", "Nginx", "Loki", "Gitea"],

    featured: false,

    readme: homelabReadme,

    images: [],
  },

  {
    id: "julio-os",
    name: "JulioOS",

    description:
      "Portfolio interactivo inspirado en Linux con un gestor de ventanas y un sistema de archivos virtual.",

    category: "development",
    status: "in-progress",

    icon: Monitor,

    technologies: ["React", "TypeScript", "Zustand", "Tailwind CSS", "Vite"],

    featured: true,

    readme: julioOsReadme,

    images: [],

    year: 2026,
  },
];