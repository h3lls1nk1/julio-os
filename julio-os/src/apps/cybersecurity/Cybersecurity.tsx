import { useState } from "react";

import type {
    SecuritySectionId,
} from "../../types/security";

import SecurityHomelab from "./sections/SecurityHomelab";

import { securitySections } from "../../config/securitySections";

import SecuritySidebar from "./components/SecuritySidebar";

import SecurityOverview from "./sections/SecurityOverview";
import SecurityLabs from "./sections/SecurityLabs";

import SectionHeading from "../../components/ui/sectionHeading/SectionHeading";

import "./Cybersecurity.css";

export default function Cybersecurity() {
    const [activeSection, setActiveSection] =
        useState<SecuritySectionId>("overview");

    const currentSection = securitySections.find(
        (section) => section.id === activeSection,
    );

    const renderSection = () => {
        switch (activeSection) {
            case "overview":
                return (
                    <SecurityOverview
                        onNavigate={setActiveSection}
                    />
                );

            case "labs":
                return <SecurityLabs />;

            case "homelab":
                return <SecurityHomelab />;

            default:
                return currentSection ? (
                    <SectionHeading
                        title={currentSection.name}
                        description={currentSection.description}
                    />
                ) : null;
        }
    };

    return (
        <div className="security-app">
            <div className="security-layout">
                <SecuritySidebar
                    activeSection={activeSection}
                    onSelect={setActiveSection}
                />

                <main
                    className="security-main"
                    key={activeSection}
                >
                    {renderSection()}
                </main>
            </div>
        </div>
    );
}