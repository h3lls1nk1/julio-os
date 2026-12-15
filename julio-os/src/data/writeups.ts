import type {
  Writeup,
  WriteupMetadata,
  WriteupDifficulty,
} from "../types/security";

const metadataFiles = import.meta.glob<WriteupMetadata>(
  "../content/writeups/*/writeup.json",
  {
    eager: true,
    import: "default",
  },
);

const markdownFiles = import.meta.glob<string>(
  "../content/writeups/*/README.md",
  {
    eager: true,
    query: "?raw",
    import: "default",
  },
);

export const writeupDifficulties: Record<WriteupDifficulty, string> = {
  easy: "Fácil",
  medium: "Media",
  hard: "Difícil",
  insane: "Experto",
};

export const writeups: Writeup[] = Object.entries(metadataFiles)
  .flatMap(([path, metadata]) => {
    const id = path.split("/").at(-2);

    if (!id) return [];

    const content = markdownFiles[`../content/writeups/${id}/README.md`];

    if (!content?.trim()) return [];

    return [
      {
        ...metadata,
        id,
        content,
      },
    ];
  })
  .sort((a, b) => b.date.localeCompare(a.date));
