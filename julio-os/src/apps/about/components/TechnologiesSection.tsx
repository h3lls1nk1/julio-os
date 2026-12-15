import { technologies } from "../../../data/technologies";

export default function TechnologiesSection() {
    return (
        <div>
            <h1>Tecnologías</h1>

            {technologies.map((group) => (
                <p key={group.id}>{group.name}</p>
            ))}
        </div>
    );
}