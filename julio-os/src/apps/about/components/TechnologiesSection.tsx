import { useState } from "react";

import {
    Search,
    X,
    SearchX,
} from "lucide-react";

import { FaCode } from "react-icons/fa6";

import { technologies } from "../../../data/technologies";
import { technologyIcons } from "../../../config/technologyIcons";

import "./TechnologiesSection.css";

const totalTechnologies = technologies.reduce(
    (total, group) => total + group.technologies.length,
    0,
);

export default function TechnologiesSection() {
    const [search, setSearch] = useState("");

    const [category, setCategory] = useState("all");

    const normalizedSearch = search.trim().toLowerCase();

    const filteredGroups = technologies
        .filter(
            (group) => category === "all" || group.id === category,
        )
        .map((group) => ({
            ...group,

            technologies: group.technologies.filter((technology) =>
                technology.toLowerCase().includes(normalizedSearch),
            ),
        }))
        .filter((group) => group.technologies.length > 0);

    const visibleTechnologies = filteredGroups.reduce(
        (total, group) => total + group.technologies.length,
        0,
    );

    const resetFilters = () => {
        setSearch("");
        setCategory("all");
    };

    return (
        <section className="technologies-section">

            <header className="technologies-heading">
                <h1>Tecnologías</h1>

                <p>
                    Lenguajes, herramientas y tecnologías que utilizo
                    en mis proyectos y entornos de aprendizaje.
                </p>
            </header>

            <div className="technologies-toolbar">

                <div className="technologies-search">
                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Buscar tecnología..."
                        aria-label="Buscar tecnología"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />

                    {search && (
                        <button
                            type="button"
                            aria-label="Limpiar búsqueda"
                            onClick={() => setSearch("")}
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>

                <select
                    className="technologies-filter"
                    value={category}
                    aria-label="Filtrar por categoría"
                    onChange={(event) => setCategory(event.target.value)}
                >
                    <option value="all">Todas las categorías</option>

                    {technologies.map((group) => (
                        <option key={group.id} value={group.id}>
                            {group.name}
                        </option>
                    ))}
                </select>

            </div>

            <div
                className="technologies-counter"
                aria-live="polite"
            >
                {visibleTechnologies} de {totalTechnologies} tecnologías
            </div>

            {filteredGroups.length === 0 ? (
                <div className="technologies-empty">
                    <SearchX size={42} strokeWidth={1.4} />

                    <h2>Sin resultados</h2>

                    <p>
                        No se han encontrado tecnologías con estos filtros.
                    </p>

                    <button type="button" onClick={resetFilters}>
                        Limpiar filtros
                    </button>
                </div>
            ) : (
                <div className="technologies-groups">
                    {filteredGroups.map((group) => (
                        <section
                            key={group.id}
                            className="technology-group"
                        >
                            <div className="technology-group-heading">
                                <h2>{group.name}</h2>

                                <span>{group.technologies.length}</span>
                            </div>

                            <ul className="technology-grid">
                                {group.technologies.map((technology) => {
                                    const config = technologyIcons[technology];

                                    const Icon = config?.icon ?? FaCode;

                                    return (
                                        <li
                                            key={technology}
                                            className="technology-item"
                                        >
                                            <Icon
                                                size={29}
                                                color={config?.color ?? "#527634"}
                                                aria-hidden="true"
                                            />

                                            <span>{technology}</span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </section>
                    ))}
                </div>
            )}
        </section>
    );
}