import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface SettingsRowProps {
    icon?: LucideIcon;
    title: string;
    description?: string;
    children: ReactNode;
    disabled?: boolean;
}

export default function SettingsRow({
    icon: Icon,
    title,
    description,
    children,
    disabled = false,
}: SettingsRowProps) {
    return (
        <div
            className={`settings-row ${disabled ? "settings-row-disabled" : ""
                }`}
        >
            {Icon && (
                <div className="settings-row-icon">
                    <Icon
                        size={22}
                        strokeWidth={1.6}
                        aria-hidden="true"
                    />
                </div>
            )}

            <div className="settings-row-information">

                <span className="settings-row-title">
                    {title}
                </span>

                {description && (
                    <span className="settings-row-description">
                        {description}
                    </span>
                )}

            </div>

            <div className="settings-row-control">
                {children}
            </div>

        </div>
    );
}