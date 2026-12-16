import { useState } from "react";

import type { SettingsSection } from "../../types/settings";

import AppearanceSettings from "./sections/AppearanceSettings";

import SettingsSidebar from "./components/SettingsSidebar";

import DesktopSettings from "./sections/DesktopSettings";
import AboutSettings from "./sections/AboutSettings";
import SystemSettings from "./sections/SystemSettings";
import "./Settings.css";
import "./components/SettingsControls.css";
import AccessibilitySettings from "./sections/AccessibilitySettings";

interface SectionInformation {
    title: string;
    description: string;
}

const sections: Record<SettingsSection, SectionInformation> = {
    appearance: {
        title: "Apariencia",
        description:
            "Personaliza el aspecto y los colores de JulioOS.",
    },


    desktop: {
        title: "Escritorio",
        description:
            "Configura el comportamiento del escritorio y sus elementos.",
    },

    accessibility: {
        title: "Accesibilidad",
        description:
            "Adapta la experiencia de JulioOS a tus necesidades.",
    },

    about: {
        title: "Acerca del sistema",
        description:
            "Información sobre JulioOS y las tecnologías utilizadas.",
    },

    system: {
        title: "Sistema",
        description:
            "Gestiona tus preferencias y el almacenamiento local.",
    },
};

export default function Settings() {
    const [activeSection, setActiveSection] =
        useState<SettingsSection>("appearance");

    const currentSection = sections[activeSection];

    return (
        <div className="settings-app">

            <SettingsSidebar
                activeSection={activeSection}
                onSectionChange={setActiveSection}
            />

            <div
                key={activeSection}
                className="settings-content"
            >
                <div className="settings-content-inner">

                    <header className="settings-heading">

                        <h2>{currentSection.title}</h2>

                        <p>{currentSection.description}</p>

                    </header>

                    <div className="settings-section-content">

                        {activeSection === "appearance" && (
                            <AppearanceSettings />
                        )}

                        {activeSection === "desktop" && <DesktopSettings />}
                        {activeSection === "about" && <AboutSettings />}
                        {activeSection === "system" && <SystemSettings />}

                        {activeSection === "accessibility" && (
                            <AccessibilitySettings />
                        )}

                    </div>

                </div>
            </div>

        </div>
    );
}