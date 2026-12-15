import type {
  HomelabData,
  ServiceCategory,
  ServiceStatus,
} from "../types/homelab";

export const serviceCategories: Record<ServiceCategory, string> = {
  infrastructure: "Infraestructura",
  development: "Desarrollo",
  security: "Seguridad",
  monitoring: "Monitorización",
  productivity: "Productividad",
  database: "Bases de datos",
};

export const serviceStatuses: Record<ServiceStatus, string> = {
  deployed: "Desplegado",
  testing: "En pruebas",
  planned: "Planificado",
};

export const homelab: HomelabData = {
  name: "Servidor doméstico",

  description:
    "Mi entorno personal de experimentación con servidores Linux, contenedores, administración de sistemas y ciberseguridad. Un espacio donde desplegar servicios, probar tecnologías y desarrollar nuevos proyectos.",

  hardware: {
    processor: "Intel Core i5-8600K",
    memory: "16 GB RAM",

    storage: ["256 GB SSD", "1 TB HDD"],

    operatingSystem: "Ubuntu Server 24.04 LTS",
    architecture: "x86_64",
    virtualization: "Docker y Docker Compose",
  },

  objectives: [
    "Administración de sistemas Linux.",
    "Despliegue de servicios mediante contenedores.",
    "Gestión centralizada de identidades.",
    "Monitorización y centralización de registros.",
    "Aplicación de buenas prácticas de seguridad.",
    "Automatización de tareas de administración.",
  ],

  services: [
    {
      id: "docker",
      name: "Docker",
      description:
        "Despliegue y administración de aplicaciones mediante contenedores.",
      category: "infrastructure",
      status: "deployed",
      website: "https://www.docker.com",
    },

    {
      id: "nginx",
      name: "Nginx",
      description: "Proxy inverso y gestión del acceso a los servicios web.",
      category: "infrastructure",
      status: "testing",
      website: "https://nginx.org",
    },

    {
      id: "gitea",
      name: "Gitea",
      description: "Alojamiento y gestión de repositorios Git privados.",
      category: "development",
      status: "testing",
      website: "https://about.gitea.com",
    },

    {
      id: "authentik",
      name: "Authentik",
      description:
        "Gestión centralizada de identidades y autenticación mediante SSO.",
      category: "security",
      status: "testing",
      website: "https://goauthentik.io",
    },

    {
      id: "paperless",
      name: "Paperless-ngx",
      description: "Digitalización, clasificación y gestión documental.",
      category: "productivity",
      status: "testing",
      website: "https://docs.paperless-ngx.com",
    },

    {
      id: "postgresql",
      name: "PostgreSQL",
      description:
        "Almacenamiento relacional de datos para los servicios desplegados.",
      category: "database",
      status: "testing",
      website: "https://www.postgresql.org",
    },

    {
      id: "redis",
      name: "Redis",
      description: "Almacenamiento en memoria, caché y gestión de tareas.",
      category: "database",
      status: "testing",
      website: "https://redis.io",
    },

    {
      id: "loki",
      name: "Grafana Loki",
      description: "Centralización y consulta de registros de los servicios.",
      category: "monitoring",
      status: "testing",
      website: "https://grafana.com/oss/loki/",
    },
  ],
};
