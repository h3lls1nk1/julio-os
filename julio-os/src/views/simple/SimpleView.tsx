import SimpleNavbar from "./components/SimpleNavbar";
import SimpleFooter from "./components/SimpleFooter";

import HeroSection from "./sections/HeroSection";
import ProjectsSection from "./sections/ProjectsSection";
import CareerSection from "./sections/CareerSection";
import TechnologiesSection from "./sections/TechnologiesSection";
import SecuritySection from "./sections/SecuritySection";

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
            </main>

            <SimpleFooter />

        </div>
    );
}