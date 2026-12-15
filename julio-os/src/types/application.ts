import type { ComponentType } from "react";
import type { LucideIcon } from "lucide-react";
import type { FileNode } from "./filesystem";

export interface ApplicationProps {
  windowId: string;
  title: string;
  file?: FileNode;
}

export interface Application {
  id: string;
  name: string;
  icon: LucideIcon;
  component: ComponentType<ApplicationProps>;

  defaultSize: {
    width: number;
    height: number;
  };

  defaultPosition?: {
    x: number;
    y: number;
  };

  showInDock: boolean;
  autoStart: boolean;

  allowMultipleInstances?: boolean;
}
