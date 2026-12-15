import type { LucideIcon } from "lucide-react";

export type ProjectCategory =
  | "development"
  | "cybersecurity"
  | "ai"
  | "systems";

export type ProjectStatus =
  | "completed"
  | "in-progress"
  | "maintenance"
  | "archived";

export interface ProjectImage {
  id: string;
  name: string;
  url: string;
  description?: string;
}

export interface Project {
  id: string;

  name: string;
  description: string;

  category: ProjectCategory;
  status?: ProjectStatus;

  icon: LucideIcon;

  technologies: string[];

  featured: boolean;

  github?: string;
  demo?: string;

  readme: string;

  images: ProjectImage[];

  year?: number;

  visible?: boolean;
}

export type ProjectMetadata = Omit<
  Project,
  "id" | "icon" | "readme" | "images"
> & {
  icon: string;
};
