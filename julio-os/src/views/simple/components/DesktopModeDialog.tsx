import { Monitor, X } from "lucide-react";

import type { Ref } from "react";

import "./DesktopModeDialog.css";

interface DesktopModeDialogProps {
    ref: Ref<HTMLDialogElement>;
    onConfirm: () => void;
}

export default function DesktopModeDialog({
    ref,
    onConfirm,
}: DesktopModeDialogProps) {
    return (
        <dialog
            ref={ref}
            className="desktop-mode-dialog"
            aria-labelledby="desktop-dialog-title"
            aria-describedby="desktop-dialog-description"
        >
            <form method="dialog">

                <div className="desktop-dialog-header">

                    <div className="desktop-dialog-icon">
                        <Monitor size={28} strokeWidth={1.6} />
                    </div>

                    <button
                        type="submit"
                        className="desktop-dialog-close"
                        aria-label="Cerrar"
                    >
                        <X size={21} />
                    </button>

                </div>

                <h2 id="desktop-dialog-title">
                    Modo escritorio
                </h2>

                <p id="desktop-dialog-description">
                    Esta experiencia está diseñada para pantallas
                    grandes y dispositivos con ratón.
                </p>

                <p>
                    Algunas funcionalidades pueden resultar difíciles
                    de utilizar en tu dispositivo.
                </p>

                <div className="desktop-dialog-actions">

                    <button
                        type="submit"
                        className="desktop-dialog-cancel"
                    >
                        Cancelar
                    </button>

                    <button
                        type="button"
                        className="desktop-dialog-confirm"
                        onClick={onConfirm}
                    >
                        Continuar
                    </button>

                </div>

            </form>
        </dialog>
    );
}