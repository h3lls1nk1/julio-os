export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string | null;
  description: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  title: string;
  institution: string;
  startYear: number;
  endYear: number | null;
  description?: string;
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
  year: number;
  credentialUrl?: string;
  fileUrl?: string;
}
