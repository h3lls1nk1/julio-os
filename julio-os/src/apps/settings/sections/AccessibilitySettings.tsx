import {
    Sparkles,
    Contrast,
    Type,
} from "lucide-react";

import type { TextSize } from "../../../types/settings";

import { useSettingsStore } from "../../../stores/settingsStore";

import SettingsGroup from "../components/SettingsGroup";
import SettingsRow from "../components/SettingsRow";
import SettingsSwitch from "../components/SettingsSwitch";
import SettingsSelect from "../components/SettingsSelect";

const textSizeOptions = [
    {
        value: "normal",
        label: "Normal",
    },
    {
        value: "large",
        label: "Grande",
    },
    {
        value: "extra-large",
        label: "Muy grande",
    },
] as const;

export default function AccessibilitySettings() {
    const settings = useSettingsStore(
        (state) => state.settings,
    );

    const updateSetting = useSettingsStore(
        (state) => state.updateSetting,
    );

    return (
        <>
            <SettingsGroup title="Visión">

                <SettingsRow
                    icon={Type}
                    title="Tamaño del texto"
                    description="Ajusta el tamaño del texto de la interfaz."
                >
                    <SettingsSelect<TextSize>
                        label="Tamaño del texto"
                        value={settings.textSize}
                        options={textSizeOptions}
                        onChange={(value) =>
                            updateSetting("textSize", value)
                        }
                    />
                </SettingsRow>

                <SettingsRow
                    icon={Contrast}
                    title="Alto contraste"
                    description="Aumenta el contraste entre los elementos de la interfaz."
                >
                    <SettingsSwitch
                        label="Alto contraste"
                        checked={settings.highContrast}
                        onChange={(value) =>
                            updateSetting("highContrast", value)
                        }
                    />
                </SettingsRow>

            </SettingsGroup>

            <SettingsGroup title="Movimiento">

                <SettingsRow
                    icon={Sparkles}
                    title="Reducir movimiento"
                    description="Minimiza las animaciones y transiciones del sistema."
                >
                    <SettingsSwitch
                        label="Reducir movimiento"
                        checked={settings.reducedMotion}
                        onChange={(value) =>
                            updateSetting("reducedMotion", value)
                        }
                    />
                </SettingsRow>

            </SettingsGroup>
        </>
    );
}