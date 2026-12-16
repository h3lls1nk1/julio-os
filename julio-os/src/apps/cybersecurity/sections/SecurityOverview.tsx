import {
    FlaskConical,
    Server,
    NotebookPen,
    ChevronRight,
} from "lucide-react";

import { writeups } from "../../../data/writeups";

import Badge from "../../../components/ui/badge/Badge";

import type { LucideIcon } from "lucide-react";

import type {
    SecuritySectionId,
} from "../../../types/security";

import "./SecurityOverview.css";

interface SecurityOverviewProps {
    onNavigate: (section: SecuritySectionId) => void;
}

interface SecurityArea {
    id: SecuritySectionId;
    title: string;
    description: string;
    icon: LucideIcon;
    comingSoon?: boolean;
}

const securityAreas: SecurityArea[] = [
    {
        id: "labs",
        title: "Laboratorios de seguridad",
        description:
            "Prácticas, auditorías y bastionado de sistemas.",
        icon: FlaskConical,
    },

    {
        id: "homelab",
        title: "Mi Homelab",
        description:
            "Infraestructura personal, servicios y experimentación.",
        icon: Server,
    },

    {
        id: "writeups",
        title: "Writeups",
        description:
            "Documentación y resolución de retos de ciberseguridad.",
        icon: NotebookPen,
        comingSoon: writeups.length === 0,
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
                        Me interesa especialmente la seguridad defensiva,
                        la monitorización de sistemas y el análisis forense.
                        Aquí comparto mis proyectos y experiencias de aprendizaje.
                    </p>
                </div>

                <img
                    className="security-hero-image"
                    src={`${import.meta.env.BASE_URL}images/about/lighthouse.webp`}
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
                                    <div className="security-area-title">
                                        <h3>{area.title}</h3>

                                        {area.comingSoon && (
                                            <Badge variant="warning" size="small" rounded>
                                                Próximamente
                                            </Badge>
                                        )}
                                    </div>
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