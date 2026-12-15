import { useState } from "react";

import {
    MapPin,
    Mail,
    Copy,
    Check,
    FileText,
    ExternalLink,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa6";

import { profile } from "../../../data/profile";
import { cvFile } from "../../../data/documents";

import { useFileOpener } from "../../../hooks/useFileOpener";

import Badge from "../../../components/ui/badge/Badge";

import "./ContactSidebar.css";

export default function ContactSidebar() {
    const { openFile } = useFileOpener();

    const [copyStatus, setCopyStatus] = useState<
        "idle" | "success" | "error"
    >("idle");

    const initials = (
        profile.firstName.charAt(0) +
        profile.lastName.charAt(0)
    ).toUpperCase();

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);

            setCopyStatus("success");
        } catch {
            setCopyStatus("error");
        }
    };

    return (
        <aside className="contact-sidebar">
            <div className="contact-profile">
                <div className="contact-avatar" aria-hidden="true">
                    {initials}
                </div>

                <div className="contact-identity">
                    <h2>{profile.fullName}</h2>

                    <p>{profile.role}</p>
                </div>

                <div className="contact-location">
                    <MapPin size={15} />

                    <span>{profile.location}</span>
                </div>

                {profile.availableForWork && (
                    <Badge variant="success" dot rounded>
                        Disponible para trabajar
                    </Badge>
                )}
            </div>

            <div className="contact-sidebar-divider" />

            <div className="contact-sidebar-section">
                <h3>Correo electrónico</h3>

                <div className="contact-email">
                    <Mail size={17} />

                    <a href={`mailto:${profile.email}`}>
                        {profile.email}
                    </a>
                </div>

                <button
                    type="button"
                    className="contact-copy-button"
                    onClick={copyEmail}
                >
                    {copyStatus === "success" ? (
                        <Check size={16} />
                    ) : (
                        <Copy size={16} />
                    )}

                    <span aria-live="polite">
                        {copyStatus === "success"
                            ? "Correo copiado"
                            : copyStatus === "error"
                                ? "No se pudo copiar"
                                : "Copiar correo"}
                    </span>
                </button>
            </div>

            <div className="contact-sidebar-divider" />

            <div className="contact-sidebar-section">
                <h3>Enlaces</h3>

                <div className="contact-links">
                    <a
                        href={profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-link"
                    >
                        <FaGithub size={19} />

                        <span>GitHub</span>

                        <ExternalLink size={14} />
                    </a>

                    <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-link"
                    >
                        <FaLinkedin size={19} />

                        <span>LinkedIn</span>

                        <ExternalLink size={14} />
                    </a>

                    <button
                        type="button"
                        className="contact-link"
                        onClick={() => openFile(cvFile)}
                    >
                        <FileText size={19} />

                        <span>Currículum</span>
                    </button>
                </div>
            </div>
        </aside>
    );
}