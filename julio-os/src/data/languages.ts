export interface Language {
  id: string;
  name: string;
  level: string;
  accreditation?: string;
  issuedAt?: string;
}

export const languages: Language[] = [
  {
    id: "es",
    name: "Castellano",
    level: "Nativo",
  },

  {
    id: "gl",
    name: "Gallego",
    level: "Nativo",
    accreditation: "CELGA 4",
  },

  {
    id: "en",
    name: "Inglés",
    level: "B1",
    accreditation: "TOEIC",
    issuedAt: "2024-02-26"
  },
];
