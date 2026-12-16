import { useState } from "react";

import {
    GraduationCap,
    ShieldCheck,
    MonitorSmartphone,
    Globe,
    ChevronDown,
} from "lucide-react";

import OrganizationLogo from "../../../components/ui/organizationLogo/OrganizationLogo";

import type { LucideIcon } from "lucide-react";

import { education } from "../../../data/education";

const educationIcons: Record<string, LucideIcon> = {
    ciberseguridad: ShieldCheck,
    dam: MonitorSmartphone,
    daw: Globe,
};

const sortedEducation = [...education].sort(
    (a, b) => b.startYear - a.startYear,
);

export default function SimpleEducation() {
    const [expandedEducation, setExpandedEducation] =
        useState<string | null>(null);

    const toggleEducation = (id: string) => {
        setExpandedEducation((previous) =>
            previous === id ? null : id,
        );
    };

    return (
        <section
            id="education"
            className="simple-education"
        >
            <h2 className="simple-section-title">
                Formación
            </h2>

            <div className="simple-education-list">
                {sortedEducation.map((item) => {
                    const Icon =
                        educationIcons[item.id] ?? GraduationCap;

                    const expanded =
                        expandedEducation === item.id;

                    return (
                        <article
                            key={item.id}
                            className="simple-education-item"
                        >
                            <div className="simple-education-icon">
                                <Icon size={28} strokeWidth={1.5} />
                            </div>

                            <div className="simple-education-content">
                                <button
                                    type="button"
                                    className="simple-career-header"
                                    disabled={!item.description}
                                    onClick={() => toggleEducation(item.id)}
                                    aria-expanded={
                                        item.description ? expanded : undefined
                                    }
                                    aria-controls={
                                        item.description
                                            ? `education-${item.id}`
                                            : undefined
                                    }
                                >
                                    <span className="simple-career-info">
                                        <span className="simple-career-title">
                                            {item.title}
                                        </span>

                                        <span className="simple-career-company organization-name">
                                            <OrganizationLogo logo={item.logo} />

                                            {item.institution}
                                        </span>

                                        <span className="simple-career-date">
                                            {item.startYear}
                                            {" — "}
                                            {item.endYear ?? "Actualidad"}
                                        </span>
                                    </span>

                                    {item.description && (
                                        <ChevronDown
                                            size={20}
                                            strokeWidth={1.7}
                                            className={`simple-career-chevron ${expanded
                                                    ? "career-chevron-open"
                                                    : ""
                                                }`}
                                        />
                                    )}
                                </button>

                                {item.description && (
                                    <div
                                        id={`education-${item.id}`}
                                        className="simple-career-detail"
                                        hidden={!expanded}
                                    >
                                        <p className="simple-education-description">
                                            {item.description}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}