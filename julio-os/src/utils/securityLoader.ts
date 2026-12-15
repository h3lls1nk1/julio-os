import type {
  SecurityLab,
  SecurityLabMetadata,
  SecurityResource,
} from "../types/security";

const metadataFiles = import.meta.glob<SecurityLabMetadata>(
  "../content/security/*/lab.json",
  {
    eager: true,
    import: "default",
  },
);

const readmeFiles = import.meta.glob<string>(
  "../content/security/*/README.md",
  {
    eager: true,
    query: "?raw",
    import: "default",
  },
);

const imageFiles = import.meta.glob<string>(
  "../content/security/*/images/*.{png,jpg,jpeg,webp,avif,svg}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const reportFiles = import.meta.glob<string>(
  "../content/security/*/reports/*.pdf",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

function getResources(
  files: Record<string, string>,
  labId: string,
  directory: "images" | "reports",
): SecurityResource[] {
  const basePath = `../content/security/${labId}/${directory}/`;

  return Object.entries(files)
    .filter(([path]) => path.startsWith(basePath))
    .sort(([a], [b]) => a.localeCompare(b, "es", { numeric: true }))
    .map(([path, url]) => {
      const filename = path.slice(basePath.length);

      return {
        id: `${labId}-${directory}-${filename}`,
        name: filename,
        url,
      };
    });
}

export function loadSecurityLabs(): SecurityLab[] {
  const labs: SecurityLab[] = [];

  for (const [path, metadata] of Object.entries(metadataFiles)) {
    const segments = path.split("/");

    const id = segments[segments.length - 2];

    if (!id) continue;

    const readmePath = `../content/security/${id}/README.md`;

    labs.push({
      ...metadata,

      id,

      content: readmeFiles[readmePath] ?? "",

      images: getResources(imageFiles, id, "images"),

      reports: getResources(reportFiles, id, "reports"),
    });
  }

  return labs.sort((a, b) => {
    const featuredDifference =
      Number(Boolean(b.featured)) - Number(Boolean(a.featured));

    if (featuredDifference !== 0) {
      return featuredDifference;
    }

    return b.year - a.year || a.title.localeCompare(b.title, "es");
  });
}
