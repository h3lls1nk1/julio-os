import {
    ArrowRight,
    ExternalLink,
    CalendarDays,
} from "lucide-react";

import { FaGithub } from "react-icons/fa6";

import type { Project } from "../../../types/project";

import {
    projectCategories,
    projectStatuses,
} from "../../../data/projects";

import "./SimpleProjectItem.css";

interface SimpleProjectItemProps {
    project: Project;
    index: number;
    expanded: boolean;
    onToggle: () => void;
}

export default function SimpleProjectItem({
    project,
    index,
    expanded,
    onToggle,
}: SimpleProjectItemProps) {
    const number = String(index + 1).padStart(2, "0");

    const visibleTechnologies =
        project.technologies.slice(0, 3);

    return (
        <article
            className={`simple-project ${expanded ? "simple-project-expanded" : ""
                }`}
        >
            <button
                type="button"
                className="simple-project-summary"
                onClick={onToggle}
                aria-expanded={expanded}
                aria-controls={`project-detail-${project.id}`}
            >
                <span className="simple-project-number">
                    {number}.
                </span>

                <span className="simple-project-information">
                    <span className="simple-project-name">
                        {project.name}
                    </span>

                    <span className="simple-project-description">
                        {project.description}
                    </span>
                </span>

                <span className="simple-project-technologies">
                    {visibleTechnologies.map((technology) => (
                        <span
                            key={technology}
                            className="simple-project-tag"
                        >
                            {technology}
                        </span>
                    ))}
                </span>

                <ArrowRight
                    className="simple-project-arrow"
                    size={25}
                    strokeWidth={1.7}
                />
            </button>

            <div
                id={`project-detail-${project.id}`}
                className="simple-project-detail"
                hidden={!expanded}
            >
                <div className="simple-project-metadata">
                    <span>
                        {projectCategories[project.category]}
                    </span>

                    {project.status && (
                        <span>
                            {projectStatuses[project.status]}
                        </span>
                    )}

                    {project.year && (
                        <span>
                            <CalendarDays size={16} />
                            {project.year}
                        </span>
                    )}
                </div>

                <div className="simple-project-detail-block">
                    <h3>Tecnologías utilizadas</h3>

                    <div className="simple-project-all-tags">
                        {project.technologies.map((technology) => (
                            <span
                                key={technology}
                                className="simple-project-tag"
                            >
                                {technology}
                            </span>
                        ))}
                    </div>
                </div>

                {project.images.length > 0 && (
                    <div className="simple-project-gallery">
                        {project.images.map((image) => (
                            <a
                                key={image.id}
                                href={image.url}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <img
                                    src={image.url}
                                    alt={image.description ?? image.name}
                                    loading="lazy"
                                />
                            </a>
                        ))}
                    </div>
                )}

                {(project.github || project.demo) && (
                    <div className="simple-project-links">
                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaGithub size={19} />

                                Repositorio
                            </a>
                        )}

                        {project.demo && (
                            <a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <ExternalLink size={18} />

                                Ver demostración
                            </a>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
}