import {
    Cpu,
    MemoryStick,
    HardDrive,
    Monitor,
    Check,
} from "lucide-react";

import {
    homelab,
    securityMeasures,
} from "../../../data/homelab";

const specifications = [
    {
        label: "Procesador",
        value: homelab.hardware.processor,
        icon: Cpu,
    },

    {
        label: "Memoria",
        value: homelab.hardware.memory,
        icon: MemoryStick,
    },

    {
        label: "Almacenamiento",
        value: homelab.hardware.storage.join(" + "),
        icon: HardDrive,
    },

    {
        label: "Sistema operativo",
        value: homelab.hardware.operatingSystem,
        icon: Monitor,
    },
];

const deployedServices = homelab.services.filter(
    (service) => service.status === "deployed",
);

const implementedMeasures = securityMeasures.filter(
    (measure) => measure.status === "implemented",
);

export default function SimpleHomelab() {
    return (
        <article className="simple-homelab">
            <h3>{homelab.name}</h3>

            <p className="simple-security-text">
                {homelab.description}
            </p>

            <div className="simple-homelab-specifications">
                {specifications.map((specification) => {
                    const Icon = specification.icon;

                    return (
                        <div
                            key={specification.label}
                            className="simple-homelab-spec"
                        >
                            <Icon size={24} strokeWidth={1.6} />

                            <div>
                                <span>{specification.label}</span>

                                <strong>{specification.value}</strong>
                            </div>
                        </div>
                    );
                })}
            </div>

            {deployedServices.length > 0 && (
                <div className="simple-security-block">
                    <h4>Servicios desplegados</h4>

                    <div className="simple-security-tags">
                        {deployedServices.map((service) => (
                            <span
                                key={service.id}
                                className="simple-project-tag"
                                title={service.description}
                            >
                                {service.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {implementedMeasures.length > 0 && (
                <div className="simple-security-block">
                    <h4>Medidas de seguridad</h4>

                    <ul className="simple-homelab-measures">
                        {implementedMeasures.map((measure) => (
                            <li key={measure.id}>
                                <Check size={18} />

                                <span>{measure.title}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </article>
    );
}