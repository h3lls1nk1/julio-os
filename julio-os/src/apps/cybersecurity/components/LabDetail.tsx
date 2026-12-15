import {
    ArrowLeft,
    BookOpen,
    CalendarDays,
    FolderOpen,
    FileText,
    Images,
    ExternalLink,
} from "lucide-react";

import type { SecurityLab } from "../../../types/security";

import {
    securityCategories,
    securityEnvironments,
} from "../../../data/security";

import { useFileOpener } from "../../../hooks/useFileOpener";

import Badge from "../../../components/ui/badge/Badge";

import "./LabDetail.css";

interface LabDetailProps {
    lab: SecurityLab;
    onBack: () => void;
}

export default function LabDetail({
    lab,
    onBack,
}: LabDetailProps) {
    const { openFile } = useFileOpener();

    const openDocumentation = () => {
        openFile({
            id: `security-lab-${lab.id}-readme`,
            name: `${lab.title}.md`,
            type: "file",
            fileType: "markdown",
            content: lab.content,
        });
    };

    return (
        <section className="lab-detail">
            <button
                type="button"
                className="lab-back-button"
                onClick={onBack}
            >
                <ArrowLeft size={17} />
                Volver a laboratorios
            </button>

            <header className="lab-detail-header">
                <Badge variant="success">
                    {securityCategories[lab.category]}
                </Badge>

                <h1>{lab.title}</h1>

                <div className="lab-detail-metadata">
                    <span>
                        <FolderOpen size={16} />
                        {securityEnvironments[lab.environment]}
                    </span>

                    <span>
                        <CalendarDays size={16} />
                        {lab.year}
                    </span>
                </div>

                <p>{lab.description}</p>
            </header>

            <div className="lab-detail-section">
                <h2>Tecnologías utilizadas</h2>

                <div className="lab-detail-tags">
                    {lab.technologies.map((technology) => (
                        <Badge key={technology}>
                            {technology}
                        </Badge>
                    ))}
                </div>
            </div>

            <div className="lab-detail-section">
                <h2>Recursos</h2>

                <div className="lab-detail-resources">
                    {lab.content.trim() && (
                        <button
                            type="button"
                            className="lab-resource"
                            onClick={openDocumentation}
                        >
                            <BookOpen size={20} />
                            Documentación del laboratorio
                        </button>
                    )}

                    {lab.reports.map((report) => (
                        <button
                            key={report.id}
                            type="button"
                            className="lab-resource"
                            onClick={() =>
                                openFile({
                                    id: report.id,
                                    name: report.name,
                                    type: "file",
                                    fileType: "pdf",
                                    url: report.url,
                                })
                            }
                        >
                            <FileText size={20} />

                            {report.name}
                        </button>
                    ))}

                    {lab.images.map((image) => (
                        <button
                            key={image.id}
                            type="button"
                            className="lab-resource"
                            onClick={() =>
                                openFile({
                                    id: image.id,
                                    name: image.name,
                                    type: "file",
                                    fileType: "image",
                                    url: image.url,
                                })
                            }
                        >
                            <Images size={20} />

                            {image.name}
                        </button>
                    ))}

                    {lab.github && (
                        <a
                            href={lab.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="lab-resource"
                        >
                            <ExternalLink size={20} />
                            Repositorio de GitHub
                        </a>
                    )}
                </div>
            </div>
        </section>
    );
}