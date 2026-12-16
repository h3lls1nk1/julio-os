import { useState } from "react";

import {
    Mail,
    Copy,
    Check,
    ArrowUp,
    Download,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa6";

import { profile } from "../../../data/profile";

import "./SimpleFooter.css";

export default function SimpleFooter() {
    const [copyStatus, setCopyStatus] = useState<
        "idle" | "success" | "error"
    >("idle");

    const currentYear = new Date().getFullYear();

    const cvUrl = `${import.meta.env.BASE_URL}${profile.cv.replace(/^\/+/, "")}`;

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);

            setCopyStatus("success");
        } catch {
            setCopyStatus("error");
        }
    };

    return (
        <footer id="contact" className="simple-footer">
            <div className="simple-container">

                <div className="simple-footer-main">

                    <div className="simple-footer-heading">
                        <h2 className="simple-section-title">
                            Contacto
                        </h2>

                        <p>
                            ¿Tienes alguna propuesta o proyecto en mente?
                        </p>
                    </div>

                    <div className="simple-footer-contact">

                        <div className="simple-footer-links">

                            <a
                                href={profile.github}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaGithub size={21} />
                                GitHub
                            </a>

                            <span className="simple-footer-divider" />

                            <a
                                href={profile.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaLinkedin size={21} />
                                LinkedIn
                            </a>

                            <span className="simple-footer-divider" />

                            <a href={`mailto:${profile.email}`}>
                                <Mail size={21} />
                                Correo
                            </a>

                        </div>

                        <div className="simple-footer-email">

                            <span>{profile.email}</span>

                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                onBlur={() => setCopyStatus("idle")}
                                aria-label="Copiar correo electrónico"
                                title="Copiar correo electrónico"
                            >
                                {copyStatus === "success" ? (
                                    <Check size={17} />
                                ) : (
                                    <Copy size={17} />
                                )}
                            </button>

                        </div>

                        <span
                            className="simple-footer-feedback"
                            role="status"
                        >
                            {copyStatus === "success" && "Correo copiado"}
                            {copyStatus === "error" &&
                                "Selecciona el correo para copiarlo manualmente."}
                        </span>

                    </div>

                    <img
                        className="simple-footer-illustration"
                        src={`${import.meta.env.BASE_URL}images/simple/coast.webp`}
                        alt=""
                        loading="lazy"
                    />

                </div>

                <div className="simple-footer-bottom">

                    <span>
                        © {currentYear} {profile.fullName}
                    </span>

                    <div className="simple-footer-actions">

                        <a href={cvUrl} download>
                            <Download size={16} />
                            Descargar CV
                        </a>

                        <a href="#home">
                            Volver arriba
                            <ArrowUp size={16} />
                        </a>

                    </div>

                </div>

            </div>
        </footer>
    );
}