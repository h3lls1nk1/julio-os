import { certifications } from "../../../data/certifications";

export default function CertificationsSection() {
    return (
        <div>
            <h1>Certificaciones</h1>

            {certifications.map((certificate) => (
                <p key={certificate.id}>{certificate.name}</p>
            ))}
        </div>
    );
}