import { ArrowUpRight, Star } from 'lucide-react'

import type { Project } from '../../../types/project'

import {
    projectCategories,
    projectStatuses,
} from '../../../data/projects'

interface ProjectCardProps {
    project: Project
    onOpen: (project: Project) => void
}

export default function ProjectCard({
    project,
    onOpen,
}: ProjectCardProps) {
    const Icon = project.icon

    const visibleTechnologies = project.technologies.slice(0, 3)

    const remainingTechnologies =
        project.technologies.length - visibleTechnologies.length

    return (
        <button
            type="button"
            className="project-card"
            onClick={() => onOpen(project)}
        >

            <div className="project-card-header">

                <div
                    className={`project-icon project-icon-${project.category}`}
                >
                    <Icon size={34} strokeWidth={1.6} />
                </div>

                <div className="project-card-heading">

                    <span className="project-category">
                        {projectCategories[project.category]}
                    </span>

                    <h3>{project.name}</h3>

                </div>

                {project.featured && (
                    <Star
                        size={17}
                        className="project-featured"
                        aria-label="Proyecto destacado"
                    />
                )}

            </div>

            <p className="project-description">
                {project.description}
            </p>

            <div className="project-technologies">

                {visibleTechnologies.map((technology) => (
                    <span
                        key={technology}
                        className="technology-tag"
                    >
                        {technology}
                    </span>
                ))}

                {remainingTechnologies > 0 && (
                    <span className="technology-tag">
                        +{remainingTechnologies}
                    </span>
                )}

            </div>

            <div className="project-card-footer">

                {project.status ? (
                    <span className={`project-status status-${project.status}`}>
                        {projectStatuses[project.status]}
                    </span>
                ) : (
                    <span />
                )}

                <span className="project-open">
                    Ver proyecto
                    <ArrowUpRight size={16} />
                </span>

            </div>

        </button>
    )
}