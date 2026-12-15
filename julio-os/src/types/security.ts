import type { LucideIcon } from "lucide-react";

export type SecuritySectionId =
  | "overview"
  | "labs"
  | "homelab"
  | "writeups"
  | "reports";

export type SecurityCategory = "blue-team" | "forensics" | "hardening";

export interface SecuritySection {
  id: SecuritySectionId;
  name: string;
  description: string;
  icon: LucideIcon;
  comingSoon?: boolean;
}

export type SecurityLabStatus = "completed" | "in-progress" | "archived";

export type SecurityEnvironment = "personal" | "academic" | "training";

export interface SecurityLabMetadata {
  title: string;
  description: string;
  category: SecurityCategory;
  environment: SecurityEnvironment;
  status: SecurityLabStatus;
  technologies: string[];
  year: number;
  featured?: boolean;
  github?: string;
}

export interface SecurityResource {
  id: string;
  name: string;
  url: string;
}

export interface SecurityLab extends SecurityLabMetadata {
  id: string;
  content: string;
  images: SecurityResource[];
  reports: SecurityResource[];
}

export type WriteupDifficulty = "easy" | "medium" | "hard" | "insane";

export interface WriteupMetadata {
  title: string;
  description: string;
  platform: string;
  difficulty: WriteupDifficulty;
  date: string;
  tags: string[];
}

export interface Writeup extends WriteupMetadata {
  id: string;
  content: string;
}