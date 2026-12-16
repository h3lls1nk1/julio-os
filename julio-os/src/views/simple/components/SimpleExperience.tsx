import { useState } from "react";

import { ChevronDown } from "lucide-react";

import { experience } from "../../../data/experience";

import OrganizationLogo from "../../../components/ui/organizationLogo/OrganizationLogo";

import {
    formatMonthYear,
    calculateDuration,
} from "../../../utils/formatDate";

const sortedExperience = [...experience].sort((a, b) =>
    b.startDate.localeCompare(a.startDate),
);

export default function SimpleExperience() {
    const [expandedJob, setExpandedJob] =
        useState<string | null>(null);

    const toggleJob = (id: string) => {
        setExpandedJob((previous) =>
            previous === id ? null : id,
        );
    };

    return (
        <section className="simple-experience">
            <h2 className="simple-section-title">
                Experiencia
            </h2>

            <div className="simple-career-timeline">
                {sortedExperience.map((job) => {
                    const expanded = expandedJob === job.id;

                    return (
                        <article
                            key={job.id}
                            className="simple-career-item"
                        >
                            <div
                                className={`simple-career-marker ${!job.endDate
                                        ? "simple-career-marker-current"
                                        : ""
                                    }`}
                            />

                            <button
                                type="button"
                                className="simple-career-header"
                                onClick={() => toggleJob(job.id)}
                                aria-expanded={expanded}
                                aria-controls={`experience-${job.id}`}
                            >
                                <span className="simple-career-info">
                                    <span className="simple-career-title">
                                        {job.position}
                                    </span>

                                    <span className="simple-career-company organization-name">
                                        <OrganizationLogo logo={job.logo} />

                                        {job.company}
                                    </span>

                                    <span className="simple-career-date">
                                        {formatMonthYear(job.startDate)}
                                        {" — "}
                                        {job.endDate
                                            ? formatMonthYear(job.endDate)
                                            : "Actualidad"}

                                        {" · "}

                                        {calculateDuration(
                                            job.startDate,
                                            job.endDate,
                                        )}
                                    </span>
                                </span>

                                <ChevronDown
                                    size={20}
                                    strokeWidth={1.7}
                                    className={`simple-career-chevron ${expanded ? "career-chevron-open" : ""
                                        }`}
                                />
                            </button>

                            <div
                                id={`experience-${job.id}`}
                                className="simple-career-detail"
                                hidden={!expanded}
                            >
                                <ul className="simple-career-tasks">
                                    {job.description.map((task) => (
                                        <li key={task}>{task}</li>
                                    ))}
                                </ul>

                                <div className="simple-career-tags">
                                    {job.technologies.map((technology) => (
                                        <span
                                            key={technology}
                                            className="simple-project-tag"
                                        >
                                            {technology}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}