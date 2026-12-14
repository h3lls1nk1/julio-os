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

Soy ${profile.fullName}.

Este es mi portfolio interactivo, inspirado en los escritorios Linux.

Puedes explorar mis proyectos, consultar mi experiencia profesional
y descubrir las tecnologías con las que trabajo.`,
    },
  ],
};
