import SimpleExperience from "../components/SimpleExperience";
import SimpleEducation from "../components/SimpleEducation";

import Languages from "../../../components/ui/languages/Languages";

import "./CareerSection.css";

export default function CareerSection() {
    return (
        <section
            id="experience"
            className="simple-section simple-career-section"
            aria-label="Experiencia, formación e idiomas"
        >
            <div className="simple-career-grid">
                <SimpleExperience />

                <SimpleEducation />
            </div>

            <Languages />

        </section>
    );
}