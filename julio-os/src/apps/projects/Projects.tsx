
import { SearchX } from 'lucide-react'
import { useState } from 'react'
import ProjectDetail from './components/ProjectDetail'

import type { Project } from '../../types/project'

import { useProjectFilters } from './hooks/useProjectFilters'

import ProjectCard from './components/ProjectCard'
import ProjectFilters from './components/ProjectFilters'

import './Projects.css'

export default function Projects() {
    const [selectedProject, setSelectedProject] =
        useState<Project | null>(null)

    const {
        query,
        setQuery,
        category,
        setCategory,
        filteredProjects,
        resetFilters,
    } = useProjectFilters()

    const openProject = (project: Project) => {
        setSelectedProject(project)
    }

    if (selectedProject) {
        return (
            <div className="projects-app">
                <ProjectDetail
                    project={selectedProject}
                    onSelect={setSelectedProject}
                    onBack={() => setSelectedProject(null)}
                />
            </div>
        )
    }

    return (
        <div className="projects-app">

            <div className="projects-header">

                <div className="projects-title">

                    <h1>Mis proyectos</h1>

                    <span className="projects-count">
                        {filteredProjects.length}
                    </span>

                </div>

                <ProjectFilters
                    query={query}
                    category={category}
                    onQueryChange={setQuery}
                    onCategoryChange={setCategory}
                />

            </div>

            <div className="projects-content">

                {filteredProjects.length > 0 ? (

                    <div className="projects-grid">

                        {filteredProjects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                onOpen={openProject}
                            />
                        ))}

                    </div>

                ) : (

                    <div className="projects-empty">

                        <SearchX size={54} strokeWidth={1.4} />

                        <h2>No se encontraron proyectos</h2>

                        <p>Prueba con otra búsqueda o categoría.</p>

                        <button onClick={resetFilters}>
                            Limpiar filtros
                        </button>

                    </div>

                )}

            </div>

        </div>
    )
}