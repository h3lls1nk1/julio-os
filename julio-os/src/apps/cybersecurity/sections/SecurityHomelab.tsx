import { useState } from "react";

import {
    Server,
    Boxes,
    Network,
    ShieldCheck,
} from "lucide-react";

import HomelabArchitecture from "../homelab/HomelabArchitecture";
import HomelabSecurity from "../homelab/HomelabSecurity";

import type { HomelabSection } from "../../../types/homelab";

import SectionHeading from "../../../components/ui/sectionHeading/SectionHeading";

import HomelabOverview from "../homelab/HomelabOverview";
import HomelabServices from "../homelab/HomelabServices";

import "./SecurityHomelab.css";

const tabs = [
    {
        id: "overview",
        name: "General",
        icon: Server,
    },

    {
        id: "services",
        name: "Servicios",
        icon: Boxes,
    },

    {
        id: "architecture",
        name: "Arquitectura",
        icon: Network,
    },

    {
        id: "security",
        name: "Seguridad",
        icon: ShieldCheck,
    },
] as const;

export default function SecurityHomelab() {
    const [activeTab, setActiveTab] =
        useState<HomelabSection>("overview");

    const renderTab = () => {
        switch (activeTab) {
            case "overview":
                return <HomelabOverview />;

            case "services":
                return <HomelabServices />;

            case "architecture":
                return <HomelabArchitecture />;

            case "security":
                return <HomelabSecurity />;
        }
    };

    return (
        <section className="homelab-section">
            <SectionHeading
                title="Mi Homelab"
                description="Infraestructura personal, servicios y experimentación."
                spacing="small"
            />

            <nav
                className="homelab-navigation"
                aria-label="Secciones del Homelab"
            >
                {tabs.map((tab) => {
                    const Icon = tab.icon;

                    return (
                        <button
                            key={tab.id}
                            type="button"
                            className={`homelab-tab ${activeTab === tab.id
                                    ? "homelab-tab-active"
                                    : ""
                                }`}
                            aria-current={
                                activeTab === tab.id ? "page" : undefined
                            }
                            onClick={() => setActiveTab(tab.id)}
                        >
                            <Icon size={17} strokeWidth={1.8} />

                            <span>{tab.name}</span>
                        </button>
                    );
                })}
            </nav>

            <div className="homelab-content" key={activeTab}>
                {renderTab()}
            </div>
        </section>
    );
}