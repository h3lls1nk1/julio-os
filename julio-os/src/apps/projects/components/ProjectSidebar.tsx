import { ArrowLeft } from 'lucide-react'

import { projects } from '../../../data/projects'

import type { Project } from '../../../types/project'

interface ProjectSidebarProps {
    selectedProject: Project
    onSelect: (project: Project) => void
    onBack: () => void
}

export default function ProjectSidebar({
    selectedProject,
    onSelect,
    onBack,
}: ProjectSidebarProps) {
    return (
        <aside className="project-sidebar">

            <button
                className="project-back"
                onClick={onBack}
            >
                <ArrowLeft size={18} />
                Todos los proyectos
            </button>

            <div className="project-sidebar-list">

                {projects.map((project) => {
                    const Icon = project.icon

                    const isActive = selectedProject.id === project.id

                    return (
                        <button
                            key={project.id}

                            className={`project-sidebar-item ${isActive ? 'project-sidebar-active' : ''
                                }`}

                            aria-current={isActive ? 'page' : undefined}

                            onClick={() => onSelect(project)}
                        >
                            <Icon size={24} strokeWidth={1.7} />

                            <div className="project-sidebar-info">

                                <span className="project-sidebar-name">
                                    {project.name}
                                </span>

                                <span className="project-sidebar-tech">
                                    {project.technologies.slice(0, 2).join(' · ')}
                                </span>

                            </div>

                        </button>
                    )
                })}

            </div>

        </aside>
    )
}