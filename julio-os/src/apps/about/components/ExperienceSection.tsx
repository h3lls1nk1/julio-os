import { experience } from "../../../data/experience";

export default function ExperienceSection() {
    return (
        <div>
            <h1>Experiencia profesional</h1>

            {experience.map((job) => (
                <p key={job.id}>
                    {job.position} · {job.company}
                </p>
            ))}
        </div>
    );
}