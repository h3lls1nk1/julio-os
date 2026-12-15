import {
    Award,
    CalendarDays,
    Building2,
    FileText,
    ExternalLink,
} from "lucide-react";

import { certifications } from "../../../data/certifications";

import { certificationFiles } from "../../../data/documents";

import { useFileOpener } from "../../../hooks/useFileOpener";

import "./CertificationsSection.css";

const sortedCertifications = [...certifications].sort(
    (a, b) => b.year - a.year,
);

export default function CertificationsSection() {
    const { openFile } = useFileOpener();

    return (
        <section className="certifications-section">
            <header className="certifications-heading">
                <h1>Certificaciones</h1>

                <p>
                    Acreditaciones y formación complementaria en tecnología
                    y ciberseguridad.
                </p>
            </header>

            <div className="certifications-list">
                {sortedCertifications.map((certificate) => {
                    const file = certificationFiles.find(
                        (item) => item.id === `certificate-${certificate.id}`,
                    );

                    return (
                        <article
                            key={certificate.id}
                            className="certification-item"
                        >
                            <div className="certification-icon">
                                <Award size={30} strokeWidth={1.6} />
                            </div>

                            <div className="certification-information">
                                <h2>{certificate.name}</h2>

                                <div className="certification-metadata">
                                    <div className="certification-issuer">
                                        <Building2 size={16} />

                                        <span>{certificate.issuer}</span>
                                    </div>

                                    <div className="certification-year">
                                        <CalendarDays size={15} />

                                        <span>{certificate.year}</span>
                                    </div>
                                </div>

                                {(file || certificate.credentialUrl) && (
                                    <div className="certification-actions">
                                        {file && (
                                            <button
                                                type="button"
                                                className="certification-button"
                                                onClick={() => openFile(file)}
                                            >
                                                <FileText size={16} />
                                                Ver certificado
                                            </button>
                                        )}

                                        {certificate.credentialUrl && (
                                            <a
                                                href={certificate.credentialUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="certification-link"
                                            >
                                                Verificar credencial
                                                <ExternalLink size={15} />
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}