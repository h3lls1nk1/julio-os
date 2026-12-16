import {
    GraduationCap,
    ShieldCheck,
    MonitorSmartphone,
    Globe,
    Landmark,
    CalendarDays,
} from "lucide-react";

import OrganizationLogo from "../../../components/ui/organizationLogo/OrganizationLogo";

import Badge from "../../../components/ui/badge/Badge";
import SectionHeading from "../../../components/ui/sectionHeading/SectionHeading";

import type { LucideIcon } from "lucide-react";

import { education } from "../../../data/education";

import "./EducationSection.css";

const educationIcons: Record<string, LucideIcon> = {
    ciberseguridad: ShieldCheck,
    dam: MonitorSmartphone,
    daw: Globe,
};

const sortedEducation = [...education].sort(
    (a, b) => b.startYear - a.startYear,
);

export default function EducationSection() {
    return (
        <section className="education-section">
            <SectionHeading
                title="Formación académica"
                description="Mi formación en desarrollo de software y ciberseguridad."
                spacing="small"
            />

            <div className="education-list">
                {sortedEducation.map((item) => {
                    const Icon = educationIcons[item.id] ?? GraduationCap;

                    return (
                        <article
                            key={item.id}
                            className="education-item"
                        >
                            <div className="education-icon">
                                <Icon size={28} strokeWidth={1.6} />
                            </div>

                            <div className="education-information">
                                <div className="education-title">
                                    <h2>{item.title}</h2>

                                    {item.endYear === null && (
                                        <Badge variant="success" rounded>
                                            En curso
                                        </Badge>
                                    )}
                                </div>

                                <div className="education-metadata">
                                    <div className="education-institution organization-name">
                                        <OrganizationLogo
                                            logo={item.logo}
                                            fallback={Landmark}
                                        />

                                        <span>{item.institution}</span>
                                    </div>

                                    <div className="education-period">
                                        <CalendarDays size={15} />

                                        <span>
                                            {item.startYear} — {item.endYear ?? "Actualidad"}
                                        </span>
                                    </div>
                                </div>

                                {item.description && (
                                    <p className="education-description">
                                        {item.description}
                                    </p>
                                )}
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}