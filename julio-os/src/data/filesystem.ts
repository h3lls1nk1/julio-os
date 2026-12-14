import readme from "../content/README.md?raw";

import type { DirectoryNode } from "../types/filesystem";
import { profile } from "./profile";

import about from "../content/personal/about.md?raw";
import experience from "../content/personal/experience.md?raw";
import education from "../content/personal/education.md?raw";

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
          content: about,
        },
        {
          id: "experience",
          name: "Experiencia.md",
          type: "file",
          fileType: "markdown",
          content: experience,
        },
        {
          id: "education",
          name: "Formación.md",
          type: "file",
          fileType: "markdown",
          content: education,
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

      children: [
        {
          id: "wallpapers",
          name: "Fondos de pantalla",
          type: "directory",

          children: [
            {
              id: "galicia-day",
              name: "Costa gallega.png",
              type: "file",
              fileType: "image",
              url: "/wallpapers/galicia-day.png",
            },
          ],
        },
      ],
    },

    {
      id: "readme",
      name: "README.md",
      type: "file",
      fileType: "markdown",
      content: readme,
    },
  ],
};
