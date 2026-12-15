import SimpleNavbar from "./components/SimpleNavbar";

import HeroSection from "./sections/HeroSection";

import { profile } from "../../data/profile";

import "./SimpleView.css";

export default function SimpleView() {
    return (
        <div className="simple-view">
            <SimpleNavbar />

            <main className="simple-container">
                <HeroSection />

                <section
                    id="projects"
                    className="simple-section"
                >
                    <h2 className="simple-section-title">
                        Proyectos destacados
                    </h2>
                </section>

                <section
                    id="experience"
                    className="simple-section"
                >
                    <h2 className="simple-section-title">
                        Experiencia y formación
                    </h2>
                </section>

                <section
                    id="technologies"
                    className="simple-section"
                >
                    <h2 className="simple-section-title">
                        Tecnologías
                    </h2>
                </section>

                <section
                    id="security"
                    className="simple-section"
                >
                    <h2 className="simple-section-title">
                        Ciberseguridad
                    </h2>
                </section>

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