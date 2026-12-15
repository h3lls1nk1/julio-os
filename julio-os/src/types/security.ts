import type { LucideIcon } from "lucide-react";

export type SecuritySectionId =
  | "overview"
  | "labs"
  | "blue-team"
  | "forensics"
  | "hardening"
  | "reports";

export type SecurityCategory = "blue-team" | "forensics" | "hardening";

export interface SecuritySection {
  id: SecuritySectionId;
  name: string;
  description: string;
  icon: LucideIcon;
}
