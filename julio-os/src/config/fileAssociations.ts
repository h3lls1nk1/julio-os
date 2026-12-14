import type { FileType } from "../types/filesystem";

export const fileAssociations: Partial<Record<FileType, string>> = {
  markdown: "markdown-viewer",
  pdf: "pdf-viewer",
  image: "image-viewer",
};
