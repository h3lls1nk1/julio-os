import type {
  HomelabData,
  ServiceCategory,
  ServiceStatus,
  ArchitectureGroup,
  SecurityMeasure,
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
      status: "deployed",
      website: "https://nginx.org",
    },

    {
      id: "gitea",
      name: "Gitea",
      description: "Alojamiento y gestión de repositorios Git privados.",
      category: "development",
      status: "deployed",
      website: "https://about.gitea.com",
    },

    {
      id: "authentik",
      name: "Authentik",
      description:
        "Gestión centralizada de identidades y autenticación mediante SSO.",
      category: "security",
      status: "deployed",
      website: "https://goauthentik.io",
    },

    {
      id: "paperless",
      name: "Paperless-ngx",
      description: "Digitalización, clasificación y gestión documental.",
      category: "productivity",
      status: "deployed",
      website: "https://docs.paperless-ngx.com",
    },

    {
      id: "postgresql",
      name: "PostgreSQL",
      description:
        "Almacenamiento relacional de datos para los servicios desplegados.",
      category: "database",
      status: "deployed",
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
    {
      id: "ssh",
      name: "OpenSSH",
      description: "Administración remota del servidor desde la red local.",
      category: "infrastructure",
      status: "deployed",
      website: "https://www.openssh.com",
    },

    {
      id: "ftp",
      name: "FTP",
      description:
        "Servicio de transferencia de archivos dentro de la red local.",
      category: "infrastructure",
      status: "deployed",
    },

    {
      id: "web-hosting",
      name: "Aplicaciones web",
      description:
        "Alojamiento y pruebas de aplicaciones web desarrolladas en proyectos personales.",
      category: "development",
      status: "deployed",
    },
  ],
};

export const architectureGroups: ArchitectureGroup[] = [
  {
    id: "access",
    name: "Acceso y administración",
    description:
      "Administración del servidor y transferencia de archivos desde otros equipos de la red local.",
    services: ["ssh", "ftp"],
  },

  {
    id: "containers",
    name: "Contenedores",
    description:
      "Gestión del ciclo de vida de los servicios mediante Docker y definición de entornos con Docker Compose.",
    services: ["docker"],
  },

  {
    id: "identity",
    name: "Acceso web e identidad",
    description:
      "Gestión del acceso a aplicaciones web y centralización de la autenticación.",
    services: ["nginx", "authentik"],
  },

  {
    id: "applications",
    name: "Aplicaciones",
    description:
      "Servicios de desarrollo, gestión documental y alojamiento de aplicaciones propias.",
    services: ["gitea", "paperless", "web-hosting"],
  },

  {
    id: "databases",
    name: "Almacenamiento de datos",
    description:
      "Persistencia de información y almacenamiento en memoria para las aplicaciones.",
    services: ["postgresql", "redis"],
  },

  {
    id: "monitoring",
    name: "Monitorización",
    description:
      "Centralización de registros para facilitar la supervisión y el análisis de incidencias.",
    services: ["loki"],
  },
];

export const securityMeasures: SecurityMeasure[] = [
  {
    id: "private-network",
    title: "Acceso limitado a la red local",
    description:
      "Los servicios del laboratorio se mantienen dentro de la red doméstica, sin exposición directa a Internet.",
    status: "implemented",
  },

  {
    id: "authentication",
    title: "Autenticación centralizada",
    description:
      "Uso de Authentik para centralizar la gestión de identidades y el acceso a los servicios integrados mediante SSO.",
    status: "implemented",
  },

  {
    id: "reverse-proxy",
    title: "Proxy inverso",
    description:
      "Utilización de Nginx como punto de acceso a los servicios web del laboratorio.",
    status: "implemented",
  },

  {
    id: "logging",
    title: "Centralización de registros",
    description:
      "Recopilación de registros mediante Grafana Loki para facilitar el análisis de incidencias.",
    status: "implemented",
  },

  {
    id: "sftp",
    title: "Transferencia cifrada de archivos",
    description: "Migración de las transferencias FTP convencionales a SFTP.",
    status: "planned",
  },

  {
    id: "backups",
    title: "Copias de seguridad automatizadas",
    description:
      "Automatización de las copias de seguridad y comprobación periódica de su restauración.",
    status: "planned",
  },

  {
    id: "network-segmentation",
    title: "Segmentación de red",
    description:
      "Separación de los servicios del laboratorio respecto al resto de dispositivos domésticos.",
    status: "planned",
  },
];