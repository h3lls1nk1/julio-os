import { useState } from "react";

import type {
    SecuritySectionId,
} from "../../types/security";

import SecurityWriteups from "./sections/SecurityWriteups";
import SecurityReports from "./sections/SecurityReports";

import SecurityHomelab from "./sections/SecurityHomelab";

import SecuritySidebar from "./components/SecuritySidebar";

import SecurityOverview from "./sections/SecurityOverview";
import SecurityLabs from "./sections/SecurityLabs";

import "./Cybersecurity.css";

export default function Cybersecurity() {
    const [activeSection, setActiveSection] =
        useState<SecuritySectionId>("overview");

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

            case "writeups":
                return <SecurityWriteups />;

            case "reports":
                return <SecurityReports />;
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