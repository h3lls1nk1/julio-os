import {
    Cpu,
    MemoryStick,
    HardDrive,
    Monitor,
    Boxes,
    CircuitBoard,
    Check,
} from "lucide-react";

import { homelab } from "../../../data/homelab";

import "./HomelabOverview.css";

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

    {
        label: "Arquitectura",
        value: homelab.hardware.architecture,
        icon: CircuitBoard,
    },

    {
        label: "Contenedores",
        value: homelab.hardware.virtualization,
        icon: Boxes,
    },
];

export default function HomelabOverview() {
    return (
        <div className="homelab-overview">
            <p className="homelab-description">
                {homelab.description}
            </p>

            <section className="homelab-block">
                <h2>Especificaciones del servidor</h2>

                <div className="homelab-specifications">
                    {specifications.map((specification) => {
                        const Icon = specification.icon;

                        return (
                            <div
                                key={specification.label}
                                className="homelab-spec"
                            >
                                <div className="homelab-spec-icon">
                                    <Icon size={23} strokeWidth={1.6} />
                                </div>

                                <div className="homelab-spec-content">
                                    <span>{specification.label}</span>

                                    <strong>{specification.value}</strong>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            <section className="homelab-block">
                <h2>Objetivos del laboratorio</h2>

                <ul className="homelab-objectives">
                    {homelab.objectives.map((objective) => (
                        <li key={objective}>
                            <Check size={17} strokeWidth={2} />

                            <span>{objective}</span>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}