import type { Project, ProjectImage, ProjectMetadata } from "../types/project";

import { projectIcons } from "../config/projectIcons";

const metadataFiles = import.meta.glob<ProjectMetadata>(
  "../content/projects/*/project.json",
  {
    eager: true,
    import: "default",
  },
);

const readmeFiles = import.meta.glob<string>(
  "../content/projects/*/README.md",
  {
    eager: true,
    query: "?raw",
    import: "default",
  },
);

const imageFiles = import.meta.glob<string>(
  "../content/projects/*/images/*.{png,jpg,jpeg,webp,avif,svg}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

function getProjectImages(projectId: string): ProjectImage[] {
  const directory = `../content/projects/${projectId}/images/`;

  return Object.entries(imageFiles)
    .filter(([path]) => path.startsWith(directory))
    .sort(([a], [b]) => a.localeCompare(b, "es", { numeric: true }))
    .map(([path, url]) => {
      const filename = path.slice(directory.length);

      return {
        id: filename,
        name: filename,
        url,
      };
    });
}

export function loadProjects(): Project[] {
  const projects: Project[] = [];

  for (const [path, metadata] of Object.entries(metadataFiles)) {
    const segments = path.split("/");

    const id = segments[segments.length - 2];

    if (!id) continue;

    if (metadata.visible === false) continue;

    const readmePath = `../content/projects/${id}/README.md`;

    const readme = readmeFiles[readmePath] ?? "";

    const icon = Object.hasOwn(projectIcons, metadata.icon)
      ? projectIcons[metadata.icon]
      : projectIcons.folder;

    const project: Project = {
      ...metadata,

      id,
      icon,

      readme,

      images: getProjectImages(id),
    };

    projects.push(project);
  }

  return projects.sort((a, b) => {
    if (a.featured !== b.featured) {
      return Number(b.featured) - Number(a.featured);
    }

    return a.name.localeCompare(b.name, "es");
  });
}