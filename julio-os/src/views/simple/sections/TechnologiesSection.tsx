import { useState } from "react";

import {
    ArrowRight,
    ArrowUp,
} from "lucide-react";

import {
    technologies,
    featuredTechnologies,
} from "../../../data/technologies";

import TechnologyLogo from "../components/TechnologyLogo";

import "./TechnologiesSection.css";

const availableTechnologies = new Set(
    technologies.flatMap((group) => group.technologies),
);

const visibleTechnologies = featuredTechnologies.filter(
    (technology) => availableTechnologies.has(technology),
);

export default function TechnologiesSection() {
    const [expanded, setExpanded] = useState(false);

    return (
        <section
            id="technologies"
            className="simple-section simple-technologies-section"
        >
            <h2 className="simple-section-title">
                Tecnologías
            </h2>

            <ul className="simple-technologies-featured">
                {visibleTechnologies.map((technology) => (
                    <li
                        key={technology}
                        className="simple-technology-featured"
                    >
                        <TechnologyLogo
                            name={technology}
                            size={29}
                        />
                    </li>
                ))}
            </ul>

            <button
                type="button"
                className="simple-technologies-toggle"
                aria-expanded={expanded}
                aria-controls="all-technologies"
                onClick={() => setExpanded(!expanded)}
            >
                {expanded ? (
                    <>
                        Mostrar menos
                        <ArrowUp size={19} />
                    </>
                ) : (
                    <>
                        Ver todas las tecnologías
                        <ArrowRight size={19} />
                    </>
                )}
            </button>

            <div
                id="all-technologies"
                className="simple-technologies-expanded"
                hidden={!expanded}
            >
                {technologies.map((group) => (
                    <section
                        key={group.id}
                        className="simple-technology-group"
                    >
                        <h3>{group.name}</h3>

                        <ul className="simple-technology-group-list">
                            {group.technologies.map((technology) => (
                                <li key={technology}>
                                    <TechnologyLogo
                                        name={technology}
                                        size={21}
                                    />
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </section>
    );
}