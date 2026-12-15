import { useState } from "react";

import { FlaskConical } from "lucide-react";

import { securityLabs } from "../../../data/security";

import type { SecurityLab } from "../../../types/security";

import SectionHeading from "../../../components/ui/sectionHeading/SectionHeading";

import LabCard from "../components/LabCard";
import LabDetail from "../components/LabDetail";

import "./SecurityLabs.css";

export default function SecurityLabs() {
    const [selectedLab, setSelectedLab] =
        useState<SecurityLab | null>(null);

    if (selectedLab) {
        return (
            <LabDetail
                lab={selectedLab}
                onBack={() => setSelectedLab(null)}
            />
        );
    }

    return (
        <section className="security-labs">
            <SectionHeading
                title="Laboratorios"
                description="Proyectos académicos y personales en los que aplico mis conocimientos de ciberseguridad."
            />

            {securityLabs.length === 0 ? (
                <div className="security-labs-empty">
                    <FlaskConical size={42} strokeWidth={1.4} />

                    <h2>Próximamente</h2>

                    <p>
                        Estoy preparando la documentación de mis laboratorios.
                    </p>
                </div>
            ) : (
                <div className="security-labs-list">
                    {securityLabs.map((lab) => (
                        <LabCard
                            key={lab.id}
                            lab={lab}
                            onOpen={() => setSelectedLab(lab)}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}