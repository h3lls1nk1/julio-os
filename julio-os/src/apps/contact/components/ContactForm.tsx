import {
    Send,
    Trash2,
    CheckCheck,
    CircleAlert,
} from "lucide-react";

import SectionHeading from "../../../components/ui/sectionHeading/SectionHeading";

import {
    useContactForm,
    MESSAGE_MAX_LENGTH,
} from "../hooks/useContactForm";

import "./ContactForm.css";

export default function ContactForm() {
    const {
        form,
        errors,
        status,
        draftStatus,
        hasContent,
        updateField,
        resetForm,
        submitForm,
    } = useContactForm();

    const handleDiscard = () => {
        if (!hasContent) return;

        const confirmed = window.confirm(
            "¿Quieres descartar el mensaje?",
        );

        if (confirmed) {
            resetForm();
        }
    };

    return (
        <section className="contact-form-section">
            <SectionHeading
                title="Escríbeme"
                description="Tienes una propuesta, una pregunta o un proyecto en mente? Estaré encantado de que contactes conmigo."
            />

            <form
                className="contact-form"
                noValidate
                onSubmit={(event) => {
                    event.preventDefault();
                    submitForm();
                }}
                onKeyDown={(event) => {
                    if (
                        (event.ctrlKey || event.metaKey) &&
                        event.key === "Enter"
                    ) {
                        event.preventDefault();

                        event.currentTarget.requestSubmit();
                    }
                }}
            >
                <div className="contact-form-row">
                    <label className="contact-field">
                        <span>Nombre</span>

                        <input
                            type="text"
                            placeholder="Tu nombre"
                            autoComplete="name"
                            maxLength={100}
                            required
                            value={form.name}
                            aria-invalid={Boolean(errors.name)}
                            onChange={(event) =>
                                updateField("name", event.target.value)
                            }
                        />

                        {errors.name && (
                            <small className="contact-field-error" role="alert">
                                {errors.name}
                            </small>
                        )}
                    </label>

                    <label className="contact-field">
                        <span>Correo electrónico</span>

                        <input
                            type="email"
                            placeholder="tu@correo.com"
                            autoComplete="email"
                            maxLength={254}
                            required
                            value={form.email}
                            aria-invalid={Boolean(errors.email)}
                            onChange={(event) =>
                                updateField("email", event.target.value)
                            }
                        />

                        {errors.email && (
                            <small className="contact-field-error" role="alert">
                                {errors.email}
                            </small>
                        )}
                    </label>
                </div>

                <label className="contact-field">
                    <span>Asunto</span>

                    <input
                        type="text"
                        placeholder="Sobre qué quieres hablar?"
                        maxLength={150}
                        required
                        value={form.subject}
                        aria-invalid={Boolean(errors.subject)}
                        onChange={(event) =>
                            updateField("subject", event.target.value)
                        }
                    />

                    {errors.subject && (
                        <small className="contact-field-error" role="alert">
                            {errors.subject}
                        </small>
                    )}
                </label>

                <label className="contact-field contact-message-field">
                    <span>Mensaje</span>

                    <textarea
                        placeholder="Escribe aquí tu mensaje..."
                        maxLength={MESSAGE_MAX_LENGTH}
                        required
                        value={form.message}
                        aria-invalid={Boolean(errors.message)}
                        onChange={(event) =>
                            updateField("message", event.target.value)
                        }
                    />

                    <div className="contact-message-footer">
                        {errors.message ? (
                            <small className="contact-field-error" role="alert">
                                {errors.message}
                            </small>
                        ) : (
                            <div
                                className="contact-draft-status"
                                aria-live="polite"
                            >
                                {draftStatus === "saved" && (
                                    <>
                                        <CheckCheck size={15} />
                                        <span>Borrador guardado</span>
                                    </>
                                )}

                                {draftStatus === "error" && (
                                    <>
                                        <CircleAlert size={15} />
                                        <span>No se pudo guardar el borrador</span>
                                    </>
                                )}
                            </div>
                        )}

                        <span className="contact-character-count">
                            {form.message.length} / {MESSAGE_MAX_LENGTH}
                        </span>
                    </div>
                </label>

                <div className="contact-form-actions">
                    <button
                        type="button"
                        className="contact-discard-button"
                        disabled={!hasContent}
                        onClick={handleDiscard}
                    >
                        <Trash2 size={17} />
                        Descartar
                    </button>

                    <button
                        type="submit"
                        className="contact-send-button"
                        disabled={status === "sending"}
                        title="Ctrl + Enter"
                    >
                        <Send size={17} />
                        Abrir en correo
                    </button>
                </div>
            </form>
        </section>
    );
}