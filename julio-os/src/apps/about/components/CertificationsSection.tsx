import {
    Award,
    CalendarDays,
    Building2,
    FileText,
    ExternalLink,
} from "lucide-react";

import OrganizationLogo from "../../../components/ui/organizationLogo/OrganizationLogo";

import SectionHeading from "../../../components/ui/sectionHeading/SectionHeading";

import { certifications } from "../../../data/certifications";

import { certificationFiles } from "../../../data/documents";

import { useFileOpener } from "../../../hooks/useFileOpener";

import "./CertificationsSection.css";

const sortedCertifications = [...certifications].sort(
    (a, b) => (b.year ?? 0) - (a.year ?? 0),
);

export default function CertificationsSection() {
    const { openFile } = useFileOpener();

    return (
        <section className="certifications-section">
            <SectionHeading
                title="Certificaciones"
                description="Acreditaciones y formación complementaria en tecnología y ciberseguridad."
            />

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

                                <span className="certification-type">
                                    {certificate.type === "course"
                                        ? "Curso de formación"
                                        : "Certificado de finalización"}

                                    {certificate.duration &&
                                        ` · ${certificate.duration} horas`}
                                </span>

                                <div className="certification-metadata">
                                    <div className="certification-issuer organization-name">
                                        <OrganizationLogo
                                            logo={certificate.logo}
                                            fallback={Building2}
                                        />

                                        <span>{certificate.issuer}</span>
                                    </div>

                                    {certificate.year && (
                                        <div className="certification-year">
                                            <CalendarDays size={16} />
                                            <span>{certificate.year}</span>
                                        </div>
                                    )}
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