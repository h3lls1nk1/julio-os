import type { Experience } from "../types/profile";

export const experience: Experience[] = [
  {
    id: "dooingit",
    company: "DooingIT Ciberseguridad",
    position: "Desarrollador PHP",
    location: "Galicia, España",
    startDate: "2025-04",
    endDate: "2025-06",

    description: [
      "Desarrollo de plugins personalizados para GLPI.",
      "Implementación de funcionalidades de control horario y gestión de permisos.",
      "Participación como observador en auditorías técnicas y normativas.",
      "Aplicación de buenas prácticas de desarrollo seguro.",
    ],

    technologies: ["PHP", "JavaScript", "SQL", "GLPI", "Git"],
  },

  {
    id: "grupo-dsg",
    company: "Grupo DSG",
    position: "Desarrollador Python",
    location: "Galicia, España",
    startDate: "2024-06",
    endDate: "2024-10",

    description: [
      "Desarrollo y mantenimiento de aplicaciones web.",
      "Integración de servicios mediante APIs.",
      "Desarrollo y mantenimiento de sitios WordPress y Drupal.",
      "Resolución de incidencias técnicas y mantenimiento de sistemas.",
    ],

    technologies: ["Python", "JavaScript", "SQL", "WordPress", "Drupal", "Git"],
  },
];
