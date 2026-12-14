import type { ComponentType } from "react";
import type { LucideIcon } from "lucide-react";

export interface ApplicationProps {
  windowId: string;
  title: string;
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
}
