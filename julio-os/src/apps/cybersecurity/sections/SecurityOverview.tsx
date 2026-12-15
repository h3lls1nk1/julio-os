import {
    Activity,
    Shield,
    Fingerprint,
    ChevronRight,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import type {
    SecuritySectionId,
    SecurityCategory,
} from "../../../types/security";

import "./SecurityOverview.css";

interface SecurityOverviewProps {
    onNavigate: (section: SecuritySectionId) => void;
}

interface SecurityArea {
    id: SecurityCategory;
    title: string;
    description: string;
    icon: LucideIcon;
}

const securityAreas: SecurityArea[] = [
    {
        id: "blue-team",
        title: "Monitorización y detección",
        description:
            "Análisis de registros, eventos de seguridad y detección de amenazas.",
        icon: Activity,
    },

    {
        id: "hardening",
        title: "Bastionado de sistemas",
        description:
            "Configuración segura de servidores, servicios y contenedores.",
        icon: Shield,
    },

    {
        id: "forensics",
        title: "Análisis forense",
        description:
            "Investigación de incidentes y análisis de evidencias digitales.",
        icon: Fingerprint,
    },
];

export default function SecurityOverview({
    onNavigate,
}: SecurityOverviewProps) {
    return (
        <section className="security-overview">
            <header className="security-hero">
                <div className="security-hero-content">
                    <h1>Centro de seguridad</h1>

                    <p>
                        Explora mis laboratorios, investigaciones y
                        prácticas de ciberseguridad defensiva.
                    </p>
                </div>

                <img
                    className="security-hero-image"
                    src={`${import.meta.env.BASE_URL}images/about/lighthouse.png`}
                    alt=""
                    draggable={false}
                />
            </header>

            <div className="security-overview-divider" />

            <section className="security-areas">
                <h2>Áreas de trabajo</h2>

                <div className="security-area-list">
                    {securityAreas.map((area) => {
                        const Icon = area.icon;

                        return (
                            <button
                                key={area.id}
                                type="button"
                                className="security-area"
                                onClick={() => onNavigate(area.id)}
                            >
                                <div className="security-area-icon">
                                    <Icon size={29} strokeWidth={1.6} />
                                </div>

                                <div className="security-area-content">
                                    <h3>{area.title}</h3>
                                    <p>{area.description}</p>
                                </div>

                                <ChevronRight
                                    className="security-area-arrow"
                                    size={20}
                                />
                            </button>
                        );
                    })}
                </div>
            </section>
        </section>
    );
}