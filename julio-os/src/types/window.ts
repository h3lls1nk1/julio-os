import type { FileNode } from "./filesystem";

export interface WindowState {
  id: string;
  appId: string;
  title: string;

  position: {
    x: number;
    y: number;
  };

  size: {
    width: number;
    height: number;
  };

  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;

  snapped: "left" | "right" | null;

  file?: FileNode;
}
