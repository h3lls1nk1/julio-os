import SimpleExperience from "../components/SimpleExperience";
import SimpleEducation from "../components/SimpleEducation";

import "./CareerSection.css";

export default function CareerSection() {
    return (
        <section
            id="experience"
            className="simple-section simple-career-section"
            aria-label="Experiencia y formación"
        >
            <div className="simple-career-grid">
                <SimpleExperience />

                <SimpleEducation />
            </div>
        </section>
    );
}