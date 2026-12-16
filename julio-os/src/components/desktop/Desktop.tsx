import NotificationContainer from "../notifications/NotificationContainer";
import TopBar from "../topbar/TopBar";
import Dock from "../dock/Dock";
import WindowManager from "../window/WindowManager";

import { useAutoStart } from "../../hooks/useAutoStart";
import { useSystemSettings } from "../../hooks/useSystemSettings";

import { useSettingsStore } from "../../stores/settingsStore";
import "./Desktop.css";
import "./Preferences.css";

export default function Desktop() {
    useAutoStart();
    const settings = useSettingsStore((state) => state.settings);

    const {
        resolvedTheme,
        desktopStyles,
    } = useSystemSettings();

    return (
        <main
            className="desktop"
            data-theme={resolvedTheme}
            data-text-size={settings.textSize}
            data-contrast={settings.highContrast ? "high" : "normal"}
            data-motion={settings.reducedMotion ? "reduced" : "normal"}
            data-window-animation={settings.windowAnimations ? "on" : "off"}
            style={desktopStyles}
        >
            <TopBar />

            <WindowManager />

            <Dock />
            <NotificationContainer />
        </main>
    );
}