import {
    GraduationCap,
    ShieldCheck,
    MonitorSmartphone,
    Globe,
    Landmark,
    CalendarDays,
} from "lucide-react";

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
            <header className="education-heading">
                <h1>Formación académica</h1>

                <p>
                    Mi formación en desarrollo de software y ciberseguridad.
                </p>
            </header>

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
                                        <span className="education-current">
                                            En curso
                                        </span>
                                    )}
                                </div>

                                <div className="education-metadata">
                                    <div className="education-institution">
                                        <Landmark size={16} />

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