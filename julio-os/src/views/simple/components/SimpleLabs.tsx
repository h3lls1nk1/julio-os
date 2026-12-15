import {
    FileText,
    BookOpen,
    ExternalLink,
    CalendarDays,
    ChevronDown,
} from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
    securityLabs,
    securityCategories,
    securityEnvironments,
    securityStatuses,
} from "../../../data/security";

export default function SimpleLabs() {
    return (
        <div className="simple-labs">
            {securityLabs.length === 0 && (
                <p>Próximamente publicaré nuevos laboratorios.</p>
            )}

            {securityLabs.map((lab) => (
                <article
                    key={lab.id}
                    className="simple-lab"
                >
                    <div className="simple-lab-heading">
                        <h3>{lab.title}</h3>

                        <span className="simple-project-tag">
                            {securityStatuses[lab.status]}
                        </span>
                    </div>

                    <div className="simple-security-metadata">
                        <span>
                            {securityCategories[lab.category]}
                        </span>

                        <span>
                            {securityEnvironments[lab.environment]}
                        </span>

                        <span>
                            <CalendarDays size={16} />
                            {lab.year}
                        </span>
                    </div>

                    <p className="simple-security-text">
                        {lab.description}
                    </p>

                    <div className="simple-security-tags">
                        {lab.technologies.map((technology) => (
                            <span
                                key={technology}
                                className="simple-project-tag"
                            >
                                {technology}
                            </span>
                        ))}
                    </div>

                    {lab.content.trim() && (
                        <details className="simple-lab-documentation">
                            <summary>
                                <BookOpen size={19} />

                                Documentación del laboratorio

                                <ChevronDown
                                    size={18}
                                    className="simple-lab-chevron"
                                />
                            </summary>

                            <div className="simple-lab-markdown">
                                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                    {lab.content}
                                </ReactMarkdown>
                            </div>
                        </details>
                    )}

                    {lab.images.length > 0 && (
                        <div className="simple-security-block">
                            <h4>Evidencias</h4>

                            <div className="simple-project-gallery">
                                {lab.images.map((image) => (
                                    <a
                                        key={image.id}
                                        href={image.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <img
                                            src={image.url}
                                            alt={image.name}
                                            loading="lazy"
                                        />
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}

                    {(lab.reports.length > 0 || lab.github) && (
                        <div className="simple-security-links">
                            {lab.reports.map((report) => (
                                <a
                                    key={report.id}
                                    href={report.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <FileText size={18} />

                                    {report.name}
                                </a>
                            ))}

                            {lab.github && (
                                <a
                                    href={lab.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <ExternalLink size={18} />

                                    Repositorio
                                </a>
                            )}
                        </div>
                    )}
                </article>
            ))}
        </div>
    );
}