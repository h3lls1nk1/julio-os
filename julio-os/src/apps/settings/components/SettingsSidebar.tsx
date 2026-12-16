import {
    Paintbrush,
    Image,
    Monitor,
    Accessibility,
    Info,
    Server,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import type { SettingsSection } from "../../../types/settings";

interface SettingsSidebarProps {
    activeSection: SettingsSection;
    onSectionChange: (section: SettingsSection) => void;
}

interface NavigationItem {
    id: SettingsSection;
    label: string;
    icon: LucideIcon;
}

const navigationItems: NavigationItem[] = [
    {
        id: "appearance",
        label: "Apariencia",
        icon: Paintbrush,
    },
    {
        id: "wallpaper",
        label: "Fondo de escritorio",
        icon: Image,
    },
    {
        id: "desktop",
        label: "Escritorio",
        icon: Monitor,
    },
    {
        id: "accessibility",
        label: "Accesibilidad",
        icon: Accessibility,
    },
    {
        id: "about",
        label: "Acerca del sistema",
        icon: Info,
    },
    {
        id: "system",
        label: "Sistema",
        icon: Server,
    },
];

export default function SettingsSidebar({
    activeSection,
    onSectionChange,
}: SettingsSidebarProps) {
    return (
        <aside className="settings-sidebar">

            <nav
                className="settings-navigation"
                aria-label="Categorías de configuración"
            >
                {navigationItems.map((item) => {
                    const Icon = item.icon;

                    const active = activeSection === item.id;

                    return (
                        <button
                            key={item.id}
                            type="button"
                            className={`settings-navigation-item ${active ? "settings-navigation-active" : ""
                                }`}
                            onClick={() => onSectionChange(item.id)}
                            aria-current={active ? "page" : undefined}
                            title={item.label}
                        >
                            <Icon
                                size={21}
                                strokeWidth={1.7}
                                aria-hidden="true"
                            />

                            <span>{item.label}</span>
                        </button>
                    );
                })}
            </nav>

        </aside>
    );
}