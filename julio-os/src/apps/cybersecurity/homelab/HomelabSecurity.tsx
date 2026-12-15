import {
    ShieldCheck,
    Clock3,
} from "lucide-react";

import { securityMeasures } from "../../../data/homelab";

import Badge from "../../../components/ui/badge/Badge";

import "./HomelabSecurity.css";

export default function HomelabSecurity() {
    return (
        <div className="homelab-security">
            <p className="homelab-security-description">
                Medidas de seguridad aplicadas en mi infraestructura
                personal y mejoras previstas para su evolución.
            </p>

            {securityMeasures.map((measure) => {
                const implemented = measure.status === "implemented";

                return (
                    <article
                        key={measure.id}
                        className="homelab-security-item"
                    >
                        <div
                            className={`homelab-security-icon ${implemented
                                    ? "security-implemented"
                                    : "security-planned"
                                }`}
                        >
                            {implemented ? (
                                <ShieldCheck size={24} strokeWidth={1.6} />
                            ) : (
                                <Clock3 size={24} strokeWidth={1.6} />
                            )}
                        </div>

                        <div className="homelab-security-content">
                            <div className="homelab-security-title">
                                <h3>{measure.title}</h3>

                                <Badge
                                    variant={implemented ? "success" : "warning"}
                                    size="small"
                                    rounded
                                >
                                    {implemented ? "Implementado" : "Planificado"}
                                </Badge>
                            </div>

                            <p>{measure.description}</p>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}