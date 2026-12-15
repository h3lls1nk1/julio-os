import { Search, X } from 'lucide-react'

import { projectCategories } from '../../../data/projects'

import type { CategoryFilter } from '../hooks/useProjectFilters'

interface ProjectFiltersProps {
    query: string
    category: CategoryFilter

    onQueryChange: (value: string) => void
    onCategoryChange: (value: CategoryFilter) => void
}

export default function ProjectFilters({
    query,
    category,
    onQueryChange,
    onCategoryChange,
}: ProjectFiltersProps) {
    const categories = [
        { id: 'all', name: 'Todos' },

        ...Object.entries(projectCategories).map(
            ([id, name]) => ({ id, name })
        ),
    ]

    return (
        <div className="projects-filters">

            <div className="projects-search">

                <Search size={18} />

                <input
                    type="text"
                    placeholder="Buscar proyectos o tecnologías..."
                    value={query}
                    aria-label="Buscar proyectos"
                    onChange={(event) => onQueryChange(event.target.value)}
                />

                {query && (
                    <button
                        onClick={() => onQueryChange('')}
                        aria-label="Limpiar búsqueda"
                    >
                        <X size={17} />
                    </button>
                )}

            </div>

            <div className="projects-categories">

                {categories.map((item) => (
                    <button
                        key={item.id}

                        className={`project-filter ${category === item.id ? 'filter-active' : ''
                            }`}

                        aria-pressed={category === item.id}

                        onClick={() =>
                            onCategoryChange(item.id as CategoryFilter)
                        }
                    >
                        {item.name}
                    </button>
                ))}

            </div>

        </div>
    )
}