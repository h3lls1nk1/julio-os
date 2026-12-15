import type { FileNode } from "../types/filesystem";

import { profile } from "./profile";

export const cvFile: FileNode = {
  id: "cv",
  name: "Curriculum.pdf",
  type: "file",
  fileType: "pdf",
  url: profile.cv,
};
