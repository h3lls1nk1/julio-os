import SimpleNavbar from "./components/SimpleNavbar";

import CareerSection from "./sections/CareerSection";

import HeroSection from "./sections/HeroSection";

import SecuritySection from "./sections/SecuritySection";

import TechnologiesSection from "./sections/TechnologiesSection";

import ProjectsSection from "./sections/ProjectsSection";

import { profile } from "../../data/profile";

import "./SimpleView.css";

export default function SimpleView() {
    return (
        <div className="simple-view">
            <SimpleNavbar />

            <main className="simple-container">
                <HeroSection />

                <ProjectsSection />

                <CareerSection />

                <TechnologiesSection />

                <SecuritySection />

                <section
                    id="contact"
                    className="simple-section"
                >
                    <h2 className="simple-section-title">
                        Contacto
                    </h2>

                    <a href={`mailto:${profile.email}`}>
                        {profile.email}
                    </a>
                </section>
            </main>
        </div>
    );
}