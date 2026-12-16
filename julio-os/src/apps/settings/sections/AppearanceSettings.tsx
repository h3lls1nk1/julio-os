import { Check } from "lucide-react";

import type { AccentColor } from "../../../types/settings";

import {
    accentColors,
    themeOptions,
} from "../../../config/themes";

import { useSettingsStore } from "../../../stores/settingsStore";

import ThemePreview from "../components/ThemePreview";
import SettingsGroup from "../components/SettingsGroup";
import SettingsRow from "../components/SettingsRow";

import "./AppearanceSettings.css";

const colorIds = Object.keys(accentColors) as AccentColor[];

export default function AppearanceSettings() {
    const theme = useSettingsStore(
        (state) => state.settings.theme,
    );

    const accentColor = useSettingsStore(
        (state) => state.settings.accentColor,
    );

    const updateSetting = useSettingsStore(
        (state) => state.updateSetting,
    );

    return (
        <>
            {/* Selección de tema */}

            <section
                className="appearance-theme-section"
                aria-label="Tema de la interfaz"
            >
                <div className="appearance-theme-grid">

                    {themeOptions.map((option) => (
                        <ThemePreview
                            key={option.id}
                            theme={option.id}
                            label={option.label}
                            selected={theme === option.id}
                            accentColor={accentColor}
                            onSelect={() =>
                                updateSetting("theme", option.id)
                            }
                        />
                    ))}

                </div>

                {theme === "system" && (
                    <p className="appearance-system-description">
                        JulioOS seguirá automáticamente el tema de tu
                        sistema operativo.
                    </p>
                )}

            </section>

            {/* Color de acento */}

            <SettingsGroup>
                <SettingsRow
                    title="Color de acento"
                    description="Personaliza botones, selecciones e indicadores."
                >
                    <div
                        className="appearance-accent-colors"
                        role="group"
                        aria-label="Color de acento"
                    >
                        {colorIds.map((id) => {
                            const color = accentColors[id];

                            const selected = accentColor === id;

                            return (
                                <button
                                    key={id}
                                    type="button"
                                    className={`appearance-color-option ${selected
                                            ? "appearance-color-selected"
                                            : ""
                                        }`}
                                    title={color.label}
                                    aria-label={color.label}
                                    aria-pressed={selected}
                                    onClick={() =>
                                        updateSetting("accentColor", id)
                                    }
                                >
                                    <span
                                        className="appearance-color-circle"
                                        style={{
                                            backgroundColor: color.preview,
                                        }}
                                    >
                                        {selected && (
                                            <Check
                                                size={19}
                                                strokeWidth={3}
                                                aria-hidden="true"
                                            />
                                        )}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </SettingsRow>
            </SettingsGroup>
        </>
    );
}