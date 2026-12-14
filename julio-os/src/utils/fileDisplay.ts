import { Folder, FileText, FileImage, File, Link } from "lucide-react";

import type { LucideIcon } from "lucide-react";
import type { FileSystemNode, FileType } from "../types/filesystem";

export const fileIcons: Record<FileType | "directory", LucideIcon> = {
  directory: Folder,
  markdown: FileText,
  text: FileText,
  image: FileImage,
  link: Link,
  pdf: File,
};

export const fileTypeLabels: Record<FileType, string> = {
  markdown: "Markdown",
  pdf: "Documento PDF",
  image: "Imagen",
  link: "Enlace",
  text: "Texto",
};

export function getFileType(item: FileSystemNode) {
  if (item.type === "directory") return "Carpeta";

  return fileTypeLabels[item.fileType];
}
