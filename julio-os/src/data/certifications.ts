import type { Certification } from "../types/profile";

export const certifications: Certification[] = [
  {
    id: "cntg-chfi",
    name: "Computer Hacking Forensic Investigator (CHFI)",
    issuer: "Centro de Novas Tecnoloxías de Galicia (CNTG)",
    year: 2025,
    type: "course",
    duration: 40,
    logo: "images/certifications/cntg.webp",
  },
  {
    id: "toeic-b1-english",
    name: "TOEIC — B1 (MCER)",
    issuer: "Capman",
    year: 2024,
    type: "certificate",
  },
  {
    id: "cisco-cybersecurity-essentials",
    name: "Cybersecurity Essentials",
    issuer: "Cisco Networking Academy",
    year: 2023,
    type: "certificate",
    logo: "images/certifications/cisco.png",
  },
  {
    id: "google-inteligencia-productividad",
    name: "Google: Inteligencia Artificial y productividad",
    issuer: "Santander Open Academy",
    year: 2025,
    type: "certificate",
    logo: "images/certifications/santander.svg",
  },
];
