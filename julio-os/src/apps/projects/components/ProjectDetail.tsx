import {
    BookOpen,
    ExternalLink,
    GitBranch,
    CalendarDays,
    ArrowLeft,
    FolderOpen
} from 'lucide-react'

import type { Project } from '../../../types/project'
import { useDirectoryOpener } from '../../../hooks/useDirectoryOpener'

import {
    projectCategories,
    projectStatuses,
} from '../../../data/projects'

import { useFileOpener } from '../../../hooks/useFileOpener'

import {
    createProjectReadme,
    getProjectPath,
} from '../../../utils/projectFilesystem'

import ProjectSidebar from './ProjectSidebar'
import ProjectGallery from './ProjectGallery'

import './ProjectDetail.css'

interface ProjectDetailProps {
    project: Project
    onSelect: (project: Project) => void
    onBack: () => void
}

export default function ProjectDetail({
    project,
    onSelect,
    onBack,
}: ProjectDetailProps) {
    const { openFile } = useFileOpener()
    const { openDirectory } = useDirectoryOpener()

    const Icon = project.icon

    const openDocumentation = () => {
        const readme = createProjectReadme(project)

        openFile(readme)
    }

    const openProjectFolder = () => {
        openDirectory(getProjectPath(project))
    }

    return (
        <div className="project-detail">

            <ProjectSidebar
                selectedProject={project}
                onSelect={onSelect}
                onBack={onBack}
            />

            <main
                key={project.id}
                className="project-detail-content"
            >

                <button
                    className="project-back-mobile"
                    onClick={onBack}
                >
                    <ArrowLeft size={18} />
                    Volver a proyectos
                </button>

                <div className="project-detail-heading">

                    <div
                        className={`project-icon project-icon-${project.category}`}
                    >
                        <Icon size={38} strokeWidth={1.6} />
                    </div>

                    <div>

                        <span className="project-category">
                            {projectCategories[project.category]}
                        </span>

                        <h1>{project.name}</h1>

                    </div>

                </div>

                <div className="project-detail-metadata">

                    {project.status && (
                        <span
                            className={`project-status status-${project.status}`}
                        >
                            {projectStatuses[project.status]}
                        </span>
                    )}

                    {project.year && (
                        <span className="project-year">
                            <CalendarDays size={15} />
                            {project.year}
                        </span>
                    )}

                </div>

                <p className="project-detail-description">
                    {project.description}
                </p>

                <ProjectGallery
                    key={project.id}
                    project={project}
                />

                <section className="project-detail-section">

                    <h2>Tecnologías utilizadas</h2>

                    <div className="project-detail-technologies">

                        {project.technologies.map((technology) => (
                            <span
                                key={technology}
                                className="technology-tag"
                            >
                                {technology}
                            </span>
                        ))}

                    </div>

                </section>

                <section className="project-detail-section">

                    <h2>Recursos</h2>

                    <div className="project-detail-actions">

                        <button
                            className="project-action project-action-primary"
                            onClick={openDocumentation}
                        >
                            <BookOpen size={19} />
                            Ver documentación
                        </button>

                        <button
                            type="button"
                            className="project-action"
                            onClick={openProjectFolder}
                        >
                            <FolderOpen size={19} />
                            Mostrar en el explorador
                        </button>

                        {project.github && (
                            <a
                                className="project-action"
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <GitBranch size={19} />
                                GitHub
                                <ExternalLink size={14} />
                            </a>
                        )}

                        {project.demo && (
                            <a
                                className="project-action"
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <ExternalLink size={18} />
                                Demo
                            </a>
                        )}

                    </div>

                </section>

            </main>

        </div>
    )
}