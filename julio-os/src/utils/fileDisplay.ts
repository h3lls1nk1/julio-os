import { Folder, FileText, FileImage, File, Link } from "lucide-react";

import type { FileSystemNode } from "../types/filesystem";

export function getFileIcon(item: FileSystemNode) {
  if (item.type === "directory") return Folder;

  switch (item.fileType) {
    case "markdown":
    case "text":
      return FileText;

    case "image":
      return FileImage;

    case "link":
      return Link;

    default:
      return File;
  }
}

export function getFileType(item: FileSystemNode) {
  if (item.type === "directory") return "Carpeta";

  const types = {
    markdown: "Markdown",
    pdf: "Documento PDF",
    image: "Imagen",
    link: "Enlace",
    text: "Texto",
  };

  return types[item.fileType];
}
