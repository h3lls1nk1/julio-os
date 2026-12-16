export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string | null;
  description: string[];
  technologies: string[];
  logo?: string;
}

export interface Education {
  id: string;
  title: string;
  institution: string;
  startYear: number;
  endYear: number | null;
  description?: string;
  logo?: string;
}

export interface TechnologyGroup {
  id: string;
  name: string;
  technologies: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year?: number;

  type: "certificate" | "course";

  duration?: number;
  logo?: string;
  credentialUrl?: string;
  fileUrl?: string;
}
