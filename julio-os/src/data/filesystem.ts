import readme from "../content/README.md?raw";

import type { DirectoryNode, FileSystemNode } from "../types/filesystem";
import { certificationFiles, cvFile } from "./documents";
import { createProjectsFilesystem } from "../utils/projectFilesystem";

import about from "../content/personal/about.md?raw";
import experience from "../content/personal/experience.md?raw";
import education from "../content/personal/education.md?raw";
import dockerHardening from "../content/security/docker-hardening/README.md?raw";


function removeEmptyDirectories(nodes: FileSystemNode[]): FileSystemNode[] {
  return nodes.flatMap((node): FileSystemNode[] => {
    if (node.type === "file") return [node];

    const children = removeEmptyDirectories(node.children);
    return children.length > 0 ? [{ ...node, children }] : [];
  });
}

export const filesystem: DirectoryNode = {
  id: "home",
  name: "julio",
  type: "directory",

  children: removeEmptyDirectories([
    {
      id: "documents",
      name: "Documentos",
      type: "directory",

      children: [
        cvFile,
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

    createProjectsFilesystem(),

    {
      id: "certifications",
      name: "Certificaciones",
      type: "directory",
      children: [...certificationFiles],
    },

    {
      id: "lab",
      name: "Laboratorio",
      type: "directory",
      children: [
        {
          id: "docker-hardening-report",
          name: "Docker_Hardening.md",
          type: "file",
          fileType: "markdown",
          content: dockerHardening,
        },
      ],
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
              name: "Costa gallega.webp",
              type: "file",
              fileType: "image",
              url: "/wallpapers/galicia-day.webp",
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

    {
      id: "hidden-message",
      name: ".secret",
      type: "file",
      fileType: "text",
      hidden: true,

      content: `Has encontrado un archivo oculto.

      Parece que sabes moverte por Linux.

      Algunos comandos no aparecen en la ayuda:

        coffee
        banner
        secret
        matrix
        42

      Gracias por explorar JulioOS.

      - Julio`,
    },
  ]),
};
