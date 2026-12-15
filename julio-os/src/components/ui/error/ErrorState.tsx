import {
    TriangleAlert,
    RotateCcw,
    X,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import "./ErrorState.css";

interface ErrorStateProps {
    title: string;
    description: string;
    icon?: LucideIcon;
    onRetry?: () => void;
    onClose?: () => void;
}

export default function ErrorState({
    title,
    description,
    icon: Icon = TriangleAlert,
    onRetry,
    onClose,
}: ErrorStateProps) {
    return (
        <div className="error-state" role="alert">
            <div className="error-state-icon">
                <Icon size={38} strokeWidth={1.6} />
            </div>

            <div className="error-state-information">
                <h2>{title}</h2>

                <p>{description}</p>
            </div>

            {(onRetry || onClose) && (
                <div className="error-state-actions">
                    {onRetry && (
                        <button
                            type="button"
                            className="error-state-button error-state-primary"
                            onClick={onRetry}
                        >
                            <RotateCcw size={17} />
                            Reintentar
                        </button>
                    )}

                    {onClose && (
                        <button
                            type="button"
                            className="error-state-button error-state-secondary"
                            onClick={onClose}
                        >
                            <X size={17} />
                            Cerrar ventana
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}