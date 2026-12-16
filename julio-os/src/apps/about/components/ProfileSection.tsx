import {
    MapPin,
    FileText,
    Mail,
    ExternalLink,
    Download
} from "lucide-react";

import Languages from "../../../components/ui/languages/Languages";

import { profile } from "../../../data/profile";

import Badge from "../../../components/ui/badge/Badge";

import { useFileOpener } from "../../../hooks/useFileOpener";
import { cvFile } from "../../../data/documents";

import "./ProfileSection.css";

export default function ProfileSection() {
    const { openFile } = useFileOpener();

    return (
        <section className="profile-section">
            <div className="profile-information">

                {profile.availableForWork && (
                    <Badge variant="success" dot rounded>
                        Disponible para trabajar
                    </Badge>
                )}

                <div className="profile-heading">
                    <h1>{profile.fullName}</h1>

                    <h2>{profile.role}</h2>

                    <div className="profile-location">
                        <MapPin size={16} />

                        <span>{profile.location}</span>
                    </div>
                </div>

                <p className="profile-description">
                    {profile.description}
                </p>

                <div className="profile-actions">
                    <button
                        type="button"
                        className="profile-button profile-button-primary"
                        onClick={() => openFile(cvFile)}
                    >
                        <FileText size={18} />
                        Ver CV
                    </button>

                    <a
                        href={`mailto:${profile.email}`}
                        className="profile-button profile-button-secondary"
                    >
                        <Mail size={18} />
                        Contactar
                    </a>
                </div>

                <div className="profile-socials">
                    <a
                        href={profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        GitHub
                        <ExternalLink size={14} />
                    </a>

                    <span className="profile-social-separator">·</span>

                    <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        LinkedIn
                        <ExternalLink size={14} />
                    </a>

                    <span className="profile-social-separator">·</span>

                    <a
                        href={profile.cv}
                        download="CV_Julio_Aller.pdf"
                    >
                        Descargar CV
                        <Download size={14} />
                    </a>
                </div>

            </div>

            <div className="profile-illustration">
                <img
                    src={`${import.meta.env.BASE_URL}images/about/lighthouse.webp`}
                    alt=""
                    draggable={false}
                />
            </div>

            <Languages />
        </section>
    );
}