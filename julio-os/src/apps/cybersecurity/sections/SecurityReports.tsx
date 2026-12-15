import {
    FileText,
    Download,
    Eye,
} from "lucide-react";

import { securityReports } from "../../../data/security";

import { useFileOpener } from "../../../hooks/useFileOpener";

import SectionHeading from "../../../components/ui/sectionHeading/SectionHeading";

import "./SecurityReports.css";

export default function SecurityReports() {
    const { openFile } = useFileOpener();

    return (
        <section className="security-reports">
            <SectionHeading
                title="Informes"
                description="Documentación técnica y memorias de mis proyectos de ciberseguridad."
            />

            <div className="security-reports-list">
                {securityReports.map((report) => (
                    <article
                        key={report.id}
                        className="security-report"
                    >
                        <div className="security-report-icon">
                            <FileText size={28} strokeWidth={1.6} />
                        </div>

                        <div className="security-report-content">
                            <h2>
                                {report.name
                                    .replace(/\.pdf$/i, "")
                                    .replace(/[-_]/g, " ")}
                            </h2>

                            <span>{report.labTitle}</span>
                        </div>

                        <div className="security-report-actions">
                            <button
                                type="button"
                                title="Abrir informe"
                                aria-label={`Abrir ${report.name}`}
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
                                <Eye size={19} />
                            </button>

                            <a
                                href={report.url}
                                download={report.name}
                                title="Descargar informe"
                                aria-label={`Descargar ${report.name}`}
                            >
                                <Download size={19} />
                            </a>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}