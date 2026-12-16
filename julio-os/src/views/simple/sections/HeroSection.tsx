import {
    MapPin,
    FileText,
    Mail,
} from "lucide-react";

import { profile } from "../../../data/profile";

import "./HeroSection.css";

export default function HeroSection() {
    return (
        <section
            id="home"
            className="simple-hero"
            aria-labelledby="hero-title"
        >
            <div className="simple-hero-content">
                {profile.availableForWork && (
                    <div className="simple-availability">
                        <span
                            className="simple-availability-dot"
                            aria-hidden="true"
                        />

                        Disponible para trabajar
                    </div>
                )}

                <h1 id="hero-title">
                    {profile.fullName}
                </h1>

                <p className="simple-hero-role">
                    {profile.role}
                </p>

                <div className="simple-hero-location">
                    <MapPin size={20} strokeWidth={1.7} />

                    <span>{profile.location}</span>
                </div>

                <div
                    className="simple-hero-divider"
                    aria-hidden="true"
                />

                <p className="simple-hero-description">
                    {profile.description}
                </p>

                <div className="simple-hero-actions">
                    <a
                        href={profile.cv}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="simple-button simple-button-primary"
                    >
                        <FileText size={21} strokeWidth={1.7} />

                        Ver CV
                    </a>

                    <a
                        href="#contact"
                        className="simple-button simple-button-secondary"
                    >
                        <Mail size={21} strokeWidth={1.7} />

                        Contactar
                    </a>
                </div>
            </div>

            <div className="simple-hero-illustration">
                <img
                    src={`${import.meta.env.BASE_URL}images/simple/lighthouse.webp`}
                    alt=""
                    draggable={false}
                    fetchPriority="high"
                    width={1536}
                    height={1024}
                />
            </div>
        </section>
    );
}