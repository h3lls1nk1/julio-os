import type { DirectoryNode } from "../types/filesystem";
import { profile } from "./profile";

export const filesystem: DirectoryNode = {
  id: "home",
  name: "julio",
  type: "directory",

  children: [
    {
      id: "documents",
      name: "Documentos",
      type: "directory",

      children: [
        {
          id: "cv",
          name: "Curriculum.pdf",
          type: "file",
          fileType: "pdf",
          url: profile.cv,
        },
        {
          id: "about-me",
          name: "Sobre_mi.md",
          type: "file",
          fileType: "markdown",
          content: profile.description,
        },
        {
          id: "experience",
          name: "Experiencia.md",
          type: "file",
          fileType: "markdown",
          content: "Experiencia profesional",
        },
        {
          id: "education",
          name: "Formación.md",
          type: "file",
          fileType: "markdown",
          content: "Formación académica",
        },
      ],
    },

    {
      id: "projects",
      name: "Proyectos",
      type: "directory",

      children: [
        {
          id: "development",
          name: "Desarrollo",
          type: "directory",
          children: [],
        },
        {
          id: "cybersecurity",
          name: "Ciberseguridad",
          type: "directory",
          children: [],
        },
        {
          id: "ai",
          name: "Inteligencia Artificial",
          type: "directory",
          children: [],
        },
        {
          id: "systems",
          name: "Sistemas",
          type: "directory",
          children: [],
        },
      ],
    },

    {
      id: "certifications",
      name: "Certificaciones",
      type: "directory",
      children: [],
    },

    {
      id: "lab",
      name: "Laboratorio",
      type: "directory",
      children: [],
    },

    {
      id: "images",
      name: "Imágenes",
      type: "directory",
      children: [],
    },

    {
      id: "readme",
      name: "README.md",
      type: "file",
      fileType: "markdown",

      content: `# Bienvenido a JulioOS

Hola, soy **Julio Aller Acuña**, desarrollador de software con formación especializada en ciberseguridad.

Este escritorio es mi portfolio personal, inspirado en los entornos de escritorio Linux.

## Sobre mí

Me interesa especialmente el desarrollo backend, la automatización de procesos, la administración de sistemas y la seguridad informática.

Disfruto desarrollando herramientas que resuelvan problemas reales y experimentando con nuevas tecnologías en mi laboratorio personal.

## Tecnologías

| Área | Tecnologías |
| --- | --- |
| Backend | Python, Django, FastAPI, PHP |
| Frontend | React, TypeScript, JavaScript |
| Bases de datos | PostgreSQL, MySQL |
| Infraestructura | Docker, Linux, Nginx |
| Automatización | Python, Ansible |
| Seguridad | Suricata, Elasticsearch, Trivy |

## Explora mi escritorio

- **Documentos:** currículum, experiencia y formación.
- **Proyectos:** aplicaciones y herramientas desarrolladas.
- **Laboratorio:** infraestructura y servicios autoalojados.
- **Certificaciones:** formación complementaria.

## Sobre JulioOS

Este portfolio está desarrollado utilizando:

- React
- TypeScript
- Zustand
- Tailwind CSS
- Vite

El sistema simula un entorno de escritorio con gestión de ventanas y un sistema de archivos virtual.

### Ejemplo de código

\`\`\`python
class JulioOS:
    def __init__(self):
        self.author = "Julio Aller Acuña"
        self.version = "0.1.0"

    def welcome(self):
        return "Bienvenido a mi portfolio"

system = JulioOS()
print(system.welcome())
\`\`\`

---

> Puedes explorar libremente el escritorio y descubrir mis proyectos.

Gracias por tu visita.
`,
    },
  ],
};
