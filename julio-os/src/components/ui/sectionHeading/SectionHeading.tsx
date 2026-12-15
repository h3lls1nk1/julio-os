import type { ReactNode } from "react";

import "./SectionHeading.css";

interface SectionHeadingProps {
    title: string;
    description?: string;
    actions?: ReactNode;
    spacing?: "small" | "medium" | "large";
}

export default function SectionHeading({
    title,
    description,
    actions,
    spacing = "medium",
}: SectionHeadingProps) {
    return (
        <header
            className={`section-heading section-heading-${spacing}`}
        >
            <div className="section-heading-content">
                <h1>{title}</h1>

                {description && <p>{description}</p>}
            </div>

            {actions && (
                <div className="section-heading-actions">
                    {actions}
                </div>
            )}
        </header>
    );
}