import { useState } from "react";

import type {
    SecuritySectionId,
} from "../../types/security";

import { securityLabs } from "../../data/security";

import { securitySections } from "../../config/securitySections";

import SecuritySidebar from "./components/SecuritySidebar";
import SecurityOverview from "./sections/SecurityOverview";

import SectionHeading from "../../components/ui/sectionHeading/SectionHeading";

import "./Cybersecurity.css";

export default function Cybersecurity() {
    const [activeSection, setActiveSection] =
        useState<SecuritySectionId>("overview");

    const currentSection = securitySections.find(
        (section) => section.id === activeSection,
    );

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
                    {activeSection === "overview" ? (
                        <SecurityOverview
                            onNavigate={setActiveSection}
                        />
                    ) : (
                        currentSection && (
                            <SectionHeading
                                title={currentSection.name}
                                description={currentSection.description}
                            />
                        )
                    )}

                    {activeSection === "labs" && (
                        <div>
                            {securityLabs.map((lab) => (
                                <div key={lab.id}>
                                    <h2>{lab.title}</h2>

                                    <p>{lab.description}</p>

                                    <p>{lab.technologies.join(" · ")}</p>

                                    <p>Imágenes: {lab.images.length}</p>

                                    <p>Informes: {lab.reports.length}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}