import { useState } from "react";

import {
    Network,
    Server,
    Terminal,
    Boxes,
    ShieldCheck,
    AppWindow,
    Database,
    Activity,
    ChevronDown,
} from "lucide-react";

import {
    homelab,
    architectureGroups,
} from "../../../data/homelab";

import Badge from "../../../components/ui/badge/Badge";

import "./HomelabArchitecture.css";

const groupIcons = {
    access: Terminal,
    containers: Boxes,
    identity: ShieldCheck,
    applications: AppWindow,
    databases: Database,
    monitoring: Activity,
};

export default function HomelabArchitecture() {
    const [selectedGroup, setSelectedGroup] = useState<
        string | null
    >(null);

    const activeGroup = architectureGroups.find(
        (group) => group.id === selectedGroup,
    );

    return (
        <div className="homelab-architecture">
            <div className="architecture-network">
                <Network size={25} strokeWidth={1.6} />

                <div>
                    <strong>Red local</strong>
                    <span>Acceso privado</span>
                </div>
            </div>

            <div className="architecture-connector" />

            <div className="architecture-server">
                <Server size={32} strokeWidth={1.6} />

                <div>
                    <strong>{homelab.name}</strong>

                    <span>
                        {homelab.hardware.operatingSystem}
                    </span>
                </div>

                <Badge variant="success" rounded>
                    Bare metal
                </Badge>
            </div>

            <div className="architecture-connector" />

            <p className="architecture-caption">
                Selecciona un componente para consultar sus servicios.
            </p>

            <div className="architecture-groups">
                {architectureGroups.map((group) => {
                    const Icon =
                        groupIcons[group.id as keyof typeof groupIcons]
                        ?? Server;

                    const isActive = selectedGroup === group.id;

                    return (
                        <button
                            key={group.id}
                            type="button"
                            className={`architecture-group ${isActive ? "architecture-group-active" : ""
                                }`}
                            aria-pressed={isActive}
                            onClick={() =>
                                setSelectedGroup(isActive ? null : group.id)
                            }
                        >
                            <Icon size={25} strokeWidth={1.6} />

                            <span>{group.name}</span>

                            <ChevronDown size={16} />
                        </button>
                    );
                })}
            </div>

            {activeGroup && (
                <div className="architecture-detail">
                    <h3>{activeGroup.name}</h3>

                    <p>{activeGroup.description}</p>

                    <div className="architecture-services">
                        {homelab.services
                            .filter((service) =>
                                activeGroup.services.includes(service.id),
                            )
                            .map((service) => (
                                <Badge key={service.id}>
                                    {service.name}
                                </Badge>
                            ))}
                    </div>
                </div>
            )}
        </div>
    );
}