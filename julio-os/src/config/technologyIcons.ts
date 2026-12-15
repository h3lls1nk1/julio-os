import type { IconType } from "react-icons";

import {
  SiPython,
  SiPhp,
  SiJavascript,
  SiTypescript,
  SiCplusplus,
  SiDjango,
  SiFastapi,
  SiSqlalchemy,
  SiReact,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiVite,
  SiPostgresql,
  SiMysql,
  SiMariadb,
  SiSqlite,
  SiLinux,
  SiDocker,
  SiNginx,
  SiAnsible,
  SiVmware,
  SiElastic,
  SiWireshark,
  SiTrivy,
  SiGit,
  SiGithub,
  SiBitbucket,
  SiPostman,
  SiSonarqubecloud,
  SiKubernetes,
  SiElasticsearch,
  SiKibana,
  SiWordpress,
  SiDrupal,
  SiOllama,
  SiQdrant,
  SiYolo,
} from "react-icons/si";

import {
  FaJava,
  FaNetworkWired,
  FaShieldHalved,
  FaBug,
  FaMagnifyingGlassChart,
  FaDatabase,
  FaTicket,
  FaBrain,
} from "react-icons/fa6";

import { VscVscode } from "react-icons/vsc";

import { TbBrandCSharp } from "react-icons/tb";

interface TechnologyIcon {
  icon: IconType;
  color: string;
}

export const technologyIcons: Record<string, TechnologyIcon> = {
  Python: {
    icon: SiPython,
    color: "#3776AB",
  },

  PHP: {
    icon: SiPhp,
    color: "#777BB4",
  },

  JavaScript: {
    icon: SiJavascript,
    color: "#C9A900",
  },

  TypeScript: {
    icon: SiTypescript,
    color: "#3178C6",
  },

  Java: {
    icon: FaJava,
    color: "#E76F00",
  },

  "C++": {
    icon: SiCplusplus,
    color: "#00599C",
  },

  "C#": {
    icon: TbBrandCSharp,
    color: "#68217A",
  },

  Django: {
    icon: SiDjango,
    color: "#092E20",
  },

  FastAPI: {
    icon: SiFastapi,
    color: "#009688",
  },

  SQLAlchemy: {
    icon: SiSqlalchemy,
    color: "#D71F00",
  },

  "REST API": {
    icon: FaNetworkWired,
    color: "#56733B",
  },

  React: {
    icon: SiReact,
    color: "#149ECA",
  },

  HTML5: {
    icon: SiHtml5,
    color: "#E34F26",
  },

  CSS3: {
    icon: SiCss,
    color: "#663399",
  },

  "Tailwind CSS": {
    icon: SiTailwindcss,
    color: "#0891B2",
  },

  Vite: {
    icon: SiVite,
    color: "#646CFF",
  },

  PostgreSQL: {
    icon: SiPostgresql,
    color: "#4169E1",
  },

  MySQL: {
    icon: SiMysql,
    color: "#4479A1",
  },

  MariaDB: {
    icon: SiMariadb,
    color: "#003545",
  },

  SQLite: {
    icon: SiSqlite,
    color: "#003B57",
  },

  Linux: {
    icon: SiLinux,
    color: "#282828",
  },

  Docker: {
    icon: SiDocker,
    color: "#2496ED",
  },

  "Docker Compose": {
    icon: SiDocker,
    color: "#176BDD",
  },

  Nginx: {
    icon: SiNginx,
    color: "#009639",
  },

  Ansible: {
    icon: SiAnsible,
    color: "#EE0000",
  },

  VMware: {
    icon: SiVmware,
    color: "#607D8B",
  },

  Wazuh: {
    icon: FaShieldHalved,
    color: "#00A9E5",
  },

  Suricata: {
    icon: FaBug,
    color: "#EF6C00",
  },

  Zeek: {
    icon: FaMagnifyingGlassChart,
    color: "#5B6977",
  },

  "Elastic Stack": {
    icon: SiElastic,
    color: "#087E8B",
  },

  Wireshark: {
    icon: SiWireshark,
    color: "#1679A7",
  },

  Lynis: {
    icon: FaShieldHalved,
    color: "#56813D",
  },

  Trivy: {
    icon: SiTrivy,
    color: "#1904DA",
  },

  Git: {
    icon: SiGit,
    color: "#F05032",
  },

  GitHub: {
    icon: SiGithub,
    color: "#181717",
  },

  Bitbucket: {
    icon: SiBitbucket,
    color: "#0052CC",
  },

  "VS Code": {
    icon: VscVscode,
    color: "#007ACC",
  },

  Postman: {
    icon: SiPostman,
    color: "#FF6C37",
  },

  SonarQube: {
    icon: SiSonarqubecloud,
    color: "#4E9BCD",
  },

  Kubernetes: {
    icon: SiKubernetes,
    color: "#326CE5",
  },

  SQL: {
    icon: FaDatabase,
    color: "#4479A1",
  },

  Elasticsearch: {
    icon: SiElasticsearch,
    color: "#007E8A",
  },

  Kibana: {
    icon: SiKibana,
    color: "#D6468A",
  },

  WordPress: {
    icon: SiWordpress,
    color: "#21759B",
  },

  Drupal: {
    icon: SiDrupal,
    color: "#0678BE",
  },

  Ollama: {
    icon: SiOllama,
    color: "#252525",
  },

  Qdrant: {
    icon: SiQdrant,
    color: "#D9365C",
  },

  YOLO: {
    icon: SiYolo,
    color: "#326CE5",
  },

  RAG: {
    icon: FaBrain,
    color: "#8056B3",
  },

  GLPI: {
    icon: FaTicket,
    color: "#D98B25",
  },
};
