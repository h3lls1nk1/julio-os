import type { ReactNode } from "react";

interface SettingsGroupProps {
    title?: string;
    description?: string;
    children: ReactNode;
}

export default function SettingsGroup({
    title,
    description,
    children,
}: SettingsGroupProps) {
    return (
        <section className="settings-group">

            {title && (
                <h3 className="settings-group-title">
                    {title}
                </h3>
            )}

            <div className="settings-group-container">
                {children}
            </div>

            {description && (
                <p className="settings-group-description">
                    {description}
                </p>
            )}

        </section>
    );
}