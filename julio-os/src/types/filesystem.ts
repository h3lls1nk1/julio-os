export type FileType = "markdown" | "pdf" | "image" | "link" | "text";

interface BaseNode {
  id: string;
  name: string;
  modifiedAt?: string;
  hidden?: boolean;
}

export interface DirectoryNode extends BaseNode {
  type: "directory";
  children: FileSystemNode[];
}

export interface FileNode extends BaseNode {
  type: "file";
  fileType: FileType;
  content?: string;
  url?: string;
  size?: number;
}

export type FileSystemNode = DirectoryNode | FileNode;

export interface SearchResult {
  node: FileSystemNode;
  path: string;
  parentPath: string;
}