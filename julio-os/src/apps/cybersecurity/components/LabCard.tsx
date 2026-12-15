import {
    Shield,
    Fingerprint,
    Activity,
    ArrowRight,
    CalendarDays,
    GraduationCap,
    Server,
    BookOpen,
} from "lucide-react";

import type { SecurityLab } from "../../../types/security";

import {
    securityCategories,
    securityEnvironments,
    securityStatuses,
} from "../../../data/security";

import Badge from "../../../components/ui/badge/Badge";

import "./LabCard.css";

interface LabCardProps {
    lab: SecurityLab;
    onOpen: () => void;
}

const categoryIcons = {
    "blue-team": Activity,
    forensics: Fingerprint,
    hardening: Shield,
};

const environmentIcons = {
    academic: GraduationCap,
    personal: Server,
    training: BookOpen,
};

const statusVariants = {
    completed: "success",
    "in-progress": "warning",
    archived: "default",
} as const;

export default function LabCard({
    lab,
    onOpen,
}: LabCardProps) {
    const Icon = categoryIcons[lab.category];

    const EnvironmentIcon = environmentIcons[lab.environment];

    return (
        <article className="lab-card">
            <div className="lab-card-header">
                <div className="lab-card-icon">
                    <Icon size={28} strokeWidth={1.6} />
                </div>

                <div className="lab-card-heading">
                    <span className="lab-card-category">
                        {securityCategories[lab.category]}
                    </span>

                    <h2>{lab.title}</h2>
                </div>

                <Badge
                    variant={statusVariants[lab.status]}
                    rounded
                >
                    {securityStatuses[lab.status]}
                </Badge>
            </div>

            <p className="lab-card-description">
                {lab.description}
            </p>

            <div className="lab-card-technologies">
                {lab.technologies.slice(0, 5).map((technology) => (
                    <Badge key={technology} size="small">
                        {technology}
                    </Badge>
                ))}

                {lab.technologies.length > 5 && (
                    <Badge size="small">
                        +{lab.technologies.length - 5}
                    </Badge>
                )}
            </div>

            <footer className="lab-card-footer">
                <div className="lab-card-metadata">
                    <span>
                        <EnvironmentIcon size={16} />
                        {securityEnvironments[lab.environment]}
                    </span>

                    <span>
                        <CalendarDays size={15} />
                        {lab.year}
                    </span>
                </div>

                <button
                    type="button"
                    className="lab-card-open"
                    onClick={onOpen}
                >
                    Ver laboratorio
                    <ArrowRight size={17} />
                </button>
            </footer>
        </article>
    );
}