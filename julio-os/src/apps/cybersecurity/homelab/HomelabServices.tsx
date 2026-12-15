import {
    SiDocker,
    SiNginx,
    SiGitea,
    SiPostgresql,
    SiRedis,
    SiGrafana,
} from "react-icons/si";

import {
    FaFingerprint, 
    FaFileLines, 
    FaTerminal,
    FaFolderOpen,
    FaGlobe, 
} from "react-icons/fa6";

import type { IconType } from "react-icons";

import { ExternalLink, Server } from "lucide-react";

import {
    homelab,
    serviceCategories,
    serviceStatuses,
} from "../../../data/homelab";

import Badge from "../../../components/ui/badge/Badge";

import "./HomelabServices.css";

const serviceIcons: Record<
    string,
    { icon: IconType; color: string }
> = {
    docker: {
        icon: SiDocker,
        color: "#2496ED",
    },

    nginx: {
        icon: SiNginx,
        color: "#009639",
    },

    gitea: {
        icon: SiGitea,
        color: "#589438",
    },

    authentik: {
        icon: FaFingerprint,
        color: "#D86C21",
    },

    paperless: {
        icon: FaFileLines,
        color: "#26734D",
    },

    postgresql: {
        icon: SiPostgresql,
        color: "#4169E1",
    },

    redis: {
        icon: SiRedis,
        color: "#C7362B",
    },

    loki: {
        icon: SiGrafana,
        color: "#E68421",
    },

    ssh: {
        icon: FaTerminal,
        color: "#354A32",
    },

    ftp: {
        icon: FaFolderOpen,
        color: "#B58A36",
    },

    "web-hosting": {
        icon: FaGlobe,
        color: "#3378AC",
    },
};

const statusVariants = {
    deployed: "success",
    testing: "warning",
    planned: "default",
} as const;

export default function HomelabServices() {
    return (
        <div className="homelab-services">
            {homelab.services.map((service) => {
                const config = serviceIcons[service.id];

                const Icon = config?.icon ?? Server;

                return (
                    <article
                        key={service.id}
                        className="homelab-service"
                    >
                        <div className="homelab-service-icon">
                            <Icon
                                size={30}
                                color={config?.color ?? "#527634"}
                            />
                        </div>

                        <div className="homelab-service-content">
                            <div className="homelab-service-heading">
                                <h3>{service.name}</h3>

                                <Badge
                                    variant={statusVariants[service.status]}
                                    size="small"
                                    rounded
                                >
                                    {serviceStatuses[service.status]}
                                </Badge>
                            </div>

                            <span className="homelab-service-category">
                                {serviceCategories[service.category]}
                            </span>

                            <p>{service.description}</p>
                        </div>

                        {service.website && (
                            <a
                                href={service.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="homelab-service-link"
                                aria-label={`Web oficial de ${service.name}`}
                                title="Web oficial"
                            >
                                <ExternalLink size={18} />
                            </a>
                        )}
                    </article>
                );
            })}
        </div>
    );
}