import SectionHeading from "../../../components/ui/sectionHeading/SectionHeading";

import "./ContactForm.css";

export default function ContactForm() {
    return (
        <section className="contact-form-section">
            <SectionHeading
                title="Escríbeme"
                description="¿Tienes una propuesta, una pregunta o un proyecto en mente? Estaré encantado de escucharte."
            />
        </section>
    );
}