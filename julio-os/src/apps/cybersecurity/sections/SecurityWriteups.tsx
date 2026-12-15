import {
    NotebookPen,
    ArrowRight,
    CalendarDays,
} from "lucide-react";

import {
    writeups,
    writeupDifficulties,
} from "../../../data/writeups";

import { useFileOpener } from "../../../hooks/useFileOpener";

import Badge from "../../../components/ui/badge/Badge";

import SectionHeading from "../../../components/ui/sectionHeading/SectionHeading";

import "./SecurityWriteups.css";

const difficultyVariants = {
    easy: "success",
    medium: "warning",
    hard: "danger",
    insane: "danger",
} as const;

export default function SecurityWriteups() {
    const { openFile } = useFileOpener();

    if (writeups.length === 0) {
        return (
            <section className="writeups-empty">
                <div className="writeups-empty-icon">
                    <NotebookPen size={46} strokeWidth={1.4} />
                </div>

                <Badge variant="warning" rounded>
                    Próximamente
                </Badge>

                <h1>Writeups de ciberseguridad</h1>

                <p>
                    Estoy preparando una colección de writeups sobre
                    retos de ciberseguridad, análisis forense y
                    seguridad defensiva.
                </p>

                <p>
                    Aquí compartiré mi metodología, los conocimientos
                    adquiridos y las conclusiones de cada ejercicio.
                </p>

                <div className="writeups-empty-tags">
                    <Badge>TryHackMe</Badge>
                    <Badge>Hack The Box</Badge>
                    <Badge>CTF</Badge>
                    <Badge>Blue Team</Badge>
                    <Badge>DFIR</Badge>
                </div>
            </section>
        );
    }

    return (
        <section className="writeups-section">
            <SectionHeading
                title="Writeups"
                description="Documentación y análisis de retos de ciberseguridad."
            />

            <div className="writeups-list">
                {writeups.map((writeup) => (
                    <article
                        key={writeup.id}
                        className="writeup-item"
                    >
                        <div className="writeup-heading">
                            <h2>{writeup.title}</h2>

                            <Badge
                                variant={difficultyVariants[writeup.difficulty]}
                                rounded
                            >
                                {writeupDifficulties[writeup.difficulty]}
                            </Badge>
                        </div>

                        <div className="writeup-metadata">
                            <span>{writeup.platform}</span>

                            <span>
                                <CalendarDays size={15} />
                                {writeup.date}
                            </span>
                        </div>

                        <p>{writeup.description}</p>

                        <div className="writeup-tags">
                            {writeup.tags.map((tag) => (
                                <Badge key={tag} size="small">
                                    {tag}
                                </Badge>
                            ))}
                        </div>

                        <button
                            type="button"
                            className="writeup-open"
                            onClick={() =>
                                openFile({
                                    id: `writeup-${writeup.id}`,
                                    name: `${writeup.title}.md`,
                                    type: "file",
                                    fileType: "markdown",
                                    content: writeup.content,
                                })
                            }
                        >
                            Leer writeup
                            <ArrowRight size={17} />
                        </button>
                    </article>
                ))}
            </div>
        </section>
    );
}