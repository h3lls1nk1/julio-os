import { education } from "../../../data/education";

export default function EducationSection() {
    return (
        <div>
            <h1>Formación académica</h1>

            {education.map((item) => (
                <p key={item.id}>{item.title}</p>
            ))}
        </div>
    );
}