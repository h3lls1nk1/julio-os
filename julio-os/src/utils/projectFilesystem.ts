import type {
  DirectoryNode,
  FileNode,
  FileSystemNode,
} from "../types/filesystem";

import { HOME_PATH } from "../config/filesystem";

import type { Project, ProjectCategory } from "../types/project";

import { projects, projectCategories } from "../data/projects";

export function createProjectReadme(project: Project): FileNode {
  return {
    id: `${project.id}-readme`,
    name: "README.md",
    type: "file",
    fileType: "markdown",

    content:
      project.readme.trim() || `# ${project.name}\n\n${project.description}`,
  };
}

export function createProjectGallery(project: Project): DirectoryNode {
  return {
    id: `${project.id}-gallery`,
    name: "Capturas",
    type: "directory",

    children: project.images.map(
      (image): FileNode => ({
        id: `${project.id}-image-${image.id}`,
        name: image.name,
        type: "file",
        fileType: "image",
        url: image.url,
      }),
    ),
  };
}

export function createProjectTechnologies(project: Project): FileNode {
  const technologies = project.technologies
    .map((technology) => `- ${technology}`)
    .join("\n");

  return {
    id: `${project.id}-technologies`,
    name: "Tecnologias.md",
    type: "file",
    fileType: "markdown",

    content: `# Tecnologías utilizadas

## ${project.name}

${technologies}`,
  };
}

export function createProjectDirectory(project: Project): DirectoryNode {
  const children: FileSystemNode[] = [
    createProjectReadme(project),
    createProjectTechnologies(project),
  ];

  if (project.images.length > 0) {
    children.push(createProjectGallery(project));
  }

  return {
    id: `project-${project.id}`,
    name: project.name,
    type: "directory",
    children,
  };
}

export function createProjectCategories(): DirectoryNode[] {
  const categories = Object.keys(projectCategories) as ProjectCategory[];

  return categories.map((category) => ({
    id: `category-${category}`,
    name: projectCategories[category],
    type: "directory",

    children: projects
      .filter((project) => project.category === category)
      .map(createProjectDirectory),
  }));
}

export function createProjectsFilesystem(): DirectoryNode {
  return {
    id: "projects",
    name: "Proyectos",
    type: "directory",
    children: createProjectCategories(),
  };
}

export function getProjectPath(project: Project): string {
  const category = projectCategories[project.category];

  return `${HOME_PATH}/Proyectos/${category}/${project.name}`;
}