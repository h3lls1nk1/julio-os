import TopBar from "../topbar/TopBar";
import Dock from "../dock/Dock";
import WindowManager from "../window/WindowManager";

import { useAutoStart } from "../../hooks/useAutoStart";
import { useSystemSettings } from "../../hooks/useSystemSettings";

import "./Desktop.css";

export default function Desktop() {
    useAutoStart();

    const {
        resolvedTheme,
        desktopStyles,
    } = useSystemSettings();

    return (
        <main
            className="desktop"
            data-theme={resolvedTheme}
            style={desktopStyles}
        >
            <TopBar />

            <WindowManager />

            <Dock />
        </main>
    );
}