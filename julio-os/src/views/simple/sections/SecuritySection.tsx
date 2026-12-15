import { useState } from "react";

import {
    FlaskConical,
    Server,
    ArrowRight,
} from "lucide-react";

import SimpleLabs from "../components/SimpleLabs";
import SimpleHomelab from "../components/SimpleHomelab";

import "./SecuritySection.css";

const securityItems = [
    {
        id: "labs",
        title: "Laboratorios",
        description:
            "Prácticas, auditorías y bastionado de sistemas.",
        icon: FlaskConical,
    },

    {
        id: "homelab",
        title: "Homelab",
        description:
            "Mi infraestructura y entorno personal de pruebas.",
        icon: Server,
    },
] as const;

type SecurityItemId = (typeof securityItems)[number]["id"];

export default function SecuritySection() {
    const [activeItem, setActiveItem] =
        useState<SecurityItemId | null>(null);

    const toggleItem = (id: SecurityItemId) => {
        setActiveItem((previous) =>
            previous === id ? null : id,
        );
    };

    return (
        <section
            id="security"
            className="simple-section simple-security"
        >
            <h2 className="simple-section-title">
                Ciberseguridad
            </h2>

            <p className="simple-security-description">
                Mi formación y mis proyectos personales se centran
                en la seguridad defensiva, la administración de
                sistemas y el bastionado de infraestructuras.
            </p>

            <div className="simple-security-grid">
                {securityItems.map((item) => {
                    const Icon = item.icon;

                    const active = activeItem === item.id;

                    return (
                        <button
                            key={item.id}
                            type="button"
                            className={`simple-security-card ${active ? "simple-security-card-active" : ""
                                }`}
                            aria-expanded={active}
                            aria-controls="simple-security-panel"
                            onClick={() => toggleItem(item.id)}
                        >
                            <Icon
                                className="simple-security-card-icon"
                                size={36}
                                strokeWidth={1.5}
                            />

                            <span className="simple-security-card-content">
                                <span className="simple-security-card-title">
                                    {item.title}
                                </span>

                                <span className="simple-security-card-description">
                                    {item.description}
                                </span>
                            </span>

                            <ArrowRight
                                className="simple-security-card-arrow"
                                size={24}
                                strokeWidth={1.7}
                            />
                        </button>
                    );
                })}
            </div>

            <div
                id="simple-security-panel"
                hidden={!activeItem}
                className="simple-security-panel"
            >
                {activeItem === "labs" && <SimpleLabs />}

                {activeItem === "homelab" && <SimpleHomelab />}
            </div>
        </section>
    );
}