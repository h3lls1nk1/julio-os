import type { Experience } from "../types/profile";

export const experience: Experience[] = [
  {
    id: "dooingit",
    company: "DooingIT Ciberseguridad",
    position: "Desarrollador PHP",
    location: "Ames, España",
    startDate: "2025-04",
    endDate: "2025-06",

    logo: "images/companies/dooingit.svg",

    description: [
      "Desarrollo de plugins personalizados para GLPI mediante PHP.",
      "Implementación de funcionalidades de control horario y gestión de permisos de usuario.",
      "Integración de aplicaicones y servicios mediante APIs.",
      "Mantenimiento y resolución de incidencias en aplicaciones web.",
      "Participación en auditorías técnicas y normativas de ciberseguridad.",
      "Aplicación de buenas prácticas de desarrollo seguro y validación de datos.",
    ],

    technologies: ["PHP", "JavaScript", "SQL", "GLPI", "Git", "REST API"],
  },

  {
    id: "grupo-dsg",
    company: "Grupo DSG",
    position: "Desarrollador fullstack",
    location: "Santiago de Compostela, España",
    startDate: "2024-04",
    endDate: "2024-11",

    logo: "images/companies/dsg.png",

    description: [
      "Desarrollo y mantenimiento de aplicaciones y herramientas internas con Python.",
      "Integración de APIs para la sincronización de datos entre sistemas y distribuidores.",
      "Automatización de procesos mediante scripts de Python y Bash.",
      "Desarrollo y mantenimiento de sitios web con WordPress y Drupal.",
      "Consultas y gestión de información en bases de datos SQL.",
      "Diagnóstico y resolución de incidencias en aplicaciones, servidores y equipos informáticos.",
    ],

    technologies: [
      "Python",
      "FastAPI",
      "Bash",
      "JavaScript",
      "SQL",
      "WordPress",
      "Drupal",
      "Git",
    ],
  },
];
