import { useState } from "react";

import {
    UserRound,
    BriefcaseBusiness,
    GraduationCap,
    CodeXml,
    Award,
} from "lucide-react";

import { certifications } from "../../data/certifications";

import ProfileSection from "./components/ProfileSection";
import ExperienceSection from "./components/ExperienceSection";
import EducationSection from "./components/EducationSection";
import TechnologiesSection from "./components/TechnologiesSection";
import CertificationsSection from "./components/CertificationsSection";

import "./About.css";

const sections = [
    {
        id: "profile",
        label: "Perfil",
        icon: UserRound,
        component: ProfileSection,
    },
    {
        id: "experience",
        label: "Experiencia",
        icon: BriefcaseBusiness,
        component: ExperienceSection,
    },
    {
        id: "education",
        label: "Formación",
        icon: GraduationCap,
        component: EducationSection,
    },
    {
        id: "technologies",
        label: "Tecnologías",
        icon: CodeXml,
        component: TechnologiesSection,
    },
    {
        id: "certifications",
        label: "Certificaciones",
        icon: Award,
        component: CertificationsSection,
    },
] as const;

type SectionId = (typeof sections)[number]["id"];

const visibleSections = sections.filter(
    (section) =>
        section.id !== "certifications" || certifications.length > 0,
);

export default function About() {
    const [activeSection, setActiveSection] =
        useState<SectionId>("profile");

    const currentSection =
        visibleSections.find(
            (section) => section.id === activeSection,
        ) ?? sections[0];

    const ActiveComponent = currentSection.component;

    return (
        <div className="about-app">
            <nav
                className="about-navigation"
                aria-label="Secciones de Sobre mí"
            >
                {visibleSections.map((section) => {
                    const Icon = section.icon;

                    return (
                        <button
                            key={section.id}
                            type="button"
                            className={`about-nav-item ${currentSection.id === section.id
                                    ? "about-nav-active"
                                    : ""
                                }`}
                            aria-current={
                                currentSection.id === section.id
                                    ? "page"
                                    : undefined
                            }
                            onClick={() => setActiveSection(section.id)}
                        >
                            <Icon size={18} strokeWidth={1.8} />

                            <span>{section.label}</span>
                        </button>
                    );
                })}
            </nav>

            <div
                className="about-content"
                key={currentSection.id}
            >
                <ActiveComponent />
            </div>
        </div>
    );
}