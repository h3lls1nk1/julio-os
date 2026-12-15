import { useState } from "react";

import {
    ArrowRight,
    ArrowUp,
} from "lucide-react";

import { projects } from "../../../data/projects";

import SimpleProjectItem from "../components/SimpleProjectItem";

import "./ProjectsSection.css";

const FEATURED_LIMIT = 3;

const featuredProjects = projects
    .filter((project) => project.featured)
    .slice(0, FEATURED_LIMIT);

export default function ProjectsSection() {
    const [showAll, setShowAll] = useState(false);

    const [expandedProject, setExpandedProject] =
        useState<string | null>(null);

    const visibleProjects =
        showAll || featuredProjects.length === 0
            ? projects
            : featuredProjects;

    const canExpandList =
        featuredProjects.length > 0 &&
        projects.length > featuredProjects.length;

    const toggleProject = (id: string) => {
        setExpandedProject((previous) =>
            previous === id ? null : id,
        );
    };

    const toggleAllProjects = () => {
        setExpandedProject(null);
        setShowAll((previous) => !previous);
    };

    return (
        <section
            id="projects"
            className="simple-section simple-projects-section"
        >
            <h2 className="simple-section-title">
                {showAll || featuredProjects.length === 0
                    ? "Proyectos"
                    : "Proyectos destacados"}
            </h2>

            <div className="simple-project-list">
                {visibleProjects.map((project, index) => (
                    <SimpleProjectItem
                        key={project.id}
                        project={project}
                        index={index}
                        expanded={expandedProject === project.id}
                        onToggle={() => toggleProject(project.id)}
                    />
                ))}
            </div>

            {canExpandList && (
                <button
                    type="button"
                    className="simple-projects-toggle"
                    onClick={toggleAllProjects}
                    aria-expanded={showAll}
                >
                    {showAll ? (
                        <>
                            Mostrar menos
                            <ArrowUp size={19} />
                        </>
                    ) : (
                        <>
                            Ver todos los proyectos
                            <ArrowRight size={19} />
                        </>
                    )}
                </button>
            )}
        </section>
    );
}