import { Check } from "lucide-react";

import type { CSSProperties } from "react";

import type {
    ThemeMode,
    AccentColor,
} from "../../../types/settings";

import { accentColors } from "../../../config/themes";

interface ThemePreviewProps {
    theme: ThemeMode;
    label: string;
    selected: boolean;
    accentColor: AccentColor;
    onSelect: () => void;
}

interface PreviewStyles extends CSSProperties {
    "--preview-accent-light": string;
    "--preview-accent-dark": string;
}

function MiniWindow() {
    return (
        <div className="theme-mini-window">

            <div className="theme-mini-header">

                <span />

                <div className="theme-mini-controls">
                    <i />
                    <i />
                    <i />
                </div>

            </div>

            <div className="theme-mini-body">

                <div className="theme-mini-sidebar">
                    <span />
                    <span />
                    <span />
                    <span />
                </div>

                <div className="theme-mini-content">

                    <div className="theme-mini-image">
                        <span />
                    </div>

                    <div className="theme-mini-lines">
                        <span />
                        <span />
                        <span />
                    </div>

                </div>

            </div>

        </div>
    );
}

function PreviewWindows() {
    return (
        <div className="theme-preview-windows">

            <div className="theme-window-back">
                <MiniWindow />
            </div>

            <div className="theme-window-front">
                <MiniWindow />
            </div>

        </div>
    );
}

export default function ThemePreview({
    theme,
    label,
    selected,
    accentColor,
    onSelect,
}: ThemePreviewProps) {
    const accent =
        accentColors[accentColor] ?? accentColors.green;

    const previewStyles: PreviewStyles = {
        "--preview-accent-light": accent.light,
        "--preview-accent-dark": accent.dark,
    };

    return (
        <button
            type="button"
            className={`theme-preview ${selected ? "theme-preview-selected" : ""
                }`}
            aria-pressed={selected}
            onClick={onSelect}
            style={previewStyles}
        >
            <div
                className="theme-preview-screen"
                aria-hidden="true"
            >
                {(theme === "light" || theme === "system") && (
                    <div className="theme-preview-layer preview-light">
                        <PreviewWindows />
                    </div>
                )}

                {(theme === "dark" || theme === "system") && (
                    <div
                        className={`theme-preview-layer preview-dark ${theme === "system"
                                ? "theme-preview-split"
                                : ""
                            }`}
                    >
                        <PreviewWindows />
                    </div>
                )}

                {selected && (
                    <span className="theme-preview-check">
                        <Check size={16} strokeWidth={3} />
                    </span>
                )}

            </div>

            <span className="theme-preview-label">
                {label}
            </span>

        </button>
    );
}