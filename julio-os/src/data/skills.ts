export interface SkillGroup {
  name: string;
  technologies: string[];
}

export const skills: SkillGroup[] = [
  {
    name: "Lenguajes",
    technologies: [
      "Python",
      "PHP",
      "JavaScript",
      "TypeScript",
      "C++",
      "C#",
      "SQL",
    ],
  },
  {
    name: "Backend",
    technologies: ["Django", "FastAPI", "SQLAlchemy", "REST APIs"],
  },
  {
    name: "Frontend",
    technologies: ["React", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    name: "Bases de datos",
    technologies: ["PostgreSQL", "MySQL", "MariaDB"],
  },
  {
    name: "Infraestructura",
    technologies: ["Linux", "Docker", "Nginx", "Ansible"],
  },
  {
    name: "Ciberseguridad",
    technologies: [
      "Wazuh",
      "Suricata",
      "Elasticsearch",
      "Kibana",
      "Zeek",
      "Trivy",
      "Lynis",
      "Wireshark",
    ],
  },
  {
    name: "Inteligencia artificial",
    technologies: ["Ollama", "Qdrant", "YOLO", "RAG"],
  },
  {
    name: "Herramientas",
    technologies: ["Git", "GitHub", "Bitbucket", "GLPI", "WordPress", "Drupal"],
  },
];
