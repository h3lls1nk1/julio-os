import type { TechnologyGroup } from "../types/profile";

export const technologies: TechnologyGroup[] = [
  {
    id: "languages",
    name: "Lenguajes de programación",
    technologies: [
      "Python",
      "PHP",
      "JavaScript",
      "TypeScript",
      "Java",
      "C++",
      "C#",
      "SQL",
      "Bash"
    ],
  },

  {
    id: "backend",
    name: "Backend",
    technologies: ["Django", "FastAPI", "SQLAlchemy", "Spring Boot", "Symfony", "REST API"],
  },

  {
    id: "frontend",
    name: "Frontend",
    technologies: ["React", "HTML5", "CSS3", "Tailwind CSS", "Vite"],
  },

  {
    id: "databases",
    name: "Bases de datos",
    technologies: ["PostgreSQL", "MySQL", "MariaDB", "SQLite", "OracleDB"],
  },

  {
    id: "infrastructure",
    name: "Sistemas e infraestructura",
    technologies: [
      "Linux",
      "Docker",
      "Docker Compose",
      "Nginx",
      "Ansible",
      "VMware",
      "Ubuntu Server"
    ],
  },

  {
    id: "security",
    name: "Ciberseguridad y laboratorio",
    technologies: [
      "Wazuh",
      "Suricata",
      "Zeek",
      "Elasticsearch",
      "Kibana",
      "Wireshark",
      "Lynis",
      "Trivy",
      "Snort",
    ],
  },

  {
    id: "ai",
    name: "Inteligencia artificial",
    technologies: ["Ollama", "Qdrant", "YOLO", "RAG"],
  },

  {
    id: "tools",
    name: "Herramientas",
    technologies: [
      "Git",
      "GitHub",
      "Bitbucket",
      "VS Code",
      "Postman",
      "SonarQube",
      "GLPI",
      "WordPress",
      "Drupal",
    ],
  },
];

export const featuredTechnologies = [
  "Python",
  "Django",
  "FastAPI",
  "React",
  "PostgreSQL",
  "Linux",
  "Docker",
  "Git",
];