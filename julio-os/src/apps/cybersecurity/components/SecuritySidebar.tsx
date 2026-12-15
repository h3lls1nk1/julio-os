import { securitySections } from "../../../config/securitySections";

import type {
    SecuritySectionId,
} from "../../../types/security";

import { securityReports } from "../../../data/security";

import "./SecuritySidebar.css";

interface SecuritySidebarProps {
    activeSection: SecuritySectionId;
    onSelect: (section: SecuritySectionId) => void;
}

export default function SecuritySidebar({
    activeSection,
    onSelect,
}: SecuritySidebarProps) {
    const visibleSections = securitySections.filter(
        (section) =>
            section.id !== "reports" || securityReports.length > 0,
    );

    return (
        <aside className="security-sidebar">
            <div className="security-sidebar-heading">
                <span>Navegación</span>
            </div>

            <nav
                className="security-navigation"
                aria-label="Secciones de ciberseguridad"
            >
                {visibleSections.map((section) => {
                    const Icon = section.icon;

                    const isActive = activeSection === section.id;

                    return (
                        <button
                            key={section.id}
                            type="button"
                            className={`security-nav-item ${isActive ? "security-nav-active" : ""
                                }`}
                            aria-current={isActive ? "page" : undefined}
                            onClick={() => onSelect(section.id)}
                        >
                            <Icon size={20} strokeWidth={1.7} />

                            <span>{section.name}</span>
                        </button>
                    );
                })}
            </nav>
        </aside>
    );
}