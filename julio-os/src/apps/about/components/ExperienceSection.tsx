import {
    CalendarDays,
    MapPin,
    Building2,
} from "lucide-react";

import OrganizationLogo from "../../../components/ui/organizationLogo/OrganizationLogo";

import { experience } from "../../../data/experience";

import SectionHeading from "../../../components/ui/sectionHeading/SectionHeading";

import Badge from "../../../components/ui/badge/Badge";

import {
    formatMonthYear,
    calculateDuration,
} from "../../../utils/formatDate";

import "./ExperienceSection.css";

const sortedExperience = [...experience].sort((a, b) =>
    b.startDate.localeCompare(a.startDate),
);

export default function ExperienceSection() {
    return (
        <section className="experience-section">
            <SectionHeading
                title="Experiencia profesional"
                description="Mi trayectoria en desarrollo de software y ciberseguridad."
                spacing="large"
            />

            <div className="experience-timeline">
                {sortedExperience.map((job) => (
                    <article
                        key={job.id}
                        className="experience-item"
                    >
                        <div
                            className={`experience-marker ${!job.endDate ? "experience-marker-current" : ""
                                }`}
                        />

                        <div className="experience-item-content">
                            <div className="experience-title">
                                <h2>{job.position}</h2>

                                {!job.endDate && (
                                    <Badge variant="success" rounded>
                                        Actualmente
                                    </Badge>
                                )}
                            </div>

                            <div className="experience-company organization-name">
                                <OrganizationLogo
                                    logo={job.logo}
                                    fallback={Building2}
                                />

                                <span>{job.company}</span>
                            </div>

                            <div className="experience-metadata">
                                <div className="experience-meta-item">
                                    <CalendarDays size={15} />

                                    <span>
                                        {formatMonthYear(job.startDate)}
                                        {" — "}
                                        {job.endDate
                                            ? formatMonthYear(job.endDate)
                                            : "Actualidad"}
                                    </span>
                                </div>

                                <Badge size="small">
                                    {calculateDuration(job.startDate, job.endDate)}
                                </Badge>

                                <div className="experience-meta-item">
                                    <MapPin size={15} />

                                    <span>{job.location}</span>
                                </div>
                            </div>

                            <ul className="experience-description">
                                {job.description.map((task) => (
                                    <li key={task}>{task}</li>
                                ))}
                            </ul>

                            <div className="experience-technologies">
                                {job.technologies.map((technology) => (
                                    <Badge key={technology}>
                                        {technology}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}