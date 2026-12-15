import {
    CalendarDays,
    MapPin,
    Building2,
} from "lucide-react";

import { experience } from "../../../data/experience";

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
            <header className="experience-heading">
                <h1>Experiencia profesional</h1>

                <p>
                    Mi trayectoria en desarrollo de software y ciberseguridad.
                </p>
            </header>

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
                                    <span className="experience-current">
                                        Actualmente
                                    </span>
                                )}
                            </div>

                            <div className="experience-company">
                                <Building2 size={17} />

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

                                <span className="experience-duration">
                                    {calculateDuration(job.startDate, job.endDate)}
                                </span>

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
                                    <span
                                        key={technology}
                                        className="experience-technology"
                                    >
                                        {technology}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}