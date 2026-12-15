export type HomelabSection =
  | "overview"
  | "services"
  | "architecture"
  | "security";

export type ServiceCategory =
  | "infrastructure"
  | "development"
  | "security"
  | "monitoring"
  | "productivity"
  | "database";

export type ServiceStatus = "deployed" | "testing" | "planned";

export interface HomelabService {
  id: string;
  name: string;
  description: string;
  category: ServiceCategory;
  status: ServiceStatus;
  website?: string;
}

export interface ServerHardware {
  processor: string;
  memory: string;
  storage: string[];
  operatingSystem: string;
  architecture: string;
  virtualization: string;
}

export interface HomelabData {
  name: string;
  description: string;
  hardware: ServerHardware;
  objectives: string[];
  services: HomelabService[];
}

export interface ArchitectureGroup {
  id: string;
  name: string;
  description: string;
  services: string[];
}

export interface SecurityMeasure {
  id: string;
  title: string;
  description: string;
  status: "implemented" | "planned";
}
