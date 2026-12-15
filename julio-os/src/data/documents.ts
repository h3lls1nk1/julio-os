import type { FileNode } from "../types/filesystem";

import { profile } from "./profile";
import { certifications } from "./certifications";

export const cvFile: FileNode = {
  id: "cv",
  name: "Curriculum.pdf",
  type: "file",
  fileType: "pdf",
  url: profile.cv,
};

export const certificationFiles: FileNode[] = certifications
  .filter((certificate) => certificate.fileUrl)
  .map((certificate) => ({
    id: `certificate-${certificate.id}`,
    name: `${certificate.name}.pdf`,
    type: "file",
    fileType: "pdf",
    url: certificate.fileUrl,
  }));
