import { Monitor, Wifi, Volume2 } from 'lucide-react'
import Clock from './Clock'
import './TopBar.css'
import { useViewStore } from "../../stores/viewStore";

export default function TopBar() {
    const setView = useViewStore(
        (state) => state.setView,
    );

    return (
        <header className="topbar">

            {/* Zona izquierda */}
            <div className="flex items-center gap-5">
                <div className="flex items-center gap-2 font-bold text-xl">
                    <span>🐧</span>
                    <span>JulioOS</span>
                </div>

                <div className="topbar-divider" />

                <button
                    type="button"
                    className="topbar-view-button"
                    onClick={() => setView("simple")}
                    title="Cambiar a la vista sencilla"
                >
                    <Monitor size={20} />

                    <span>Vista sencilla</span>
                </button>
            </div>

            {/* Zona central */}
            <div className="flex items-center gap-3">
                {Array.from({ length: 5 }, (_, index) => (
                    <span
                        key={index}
                        className={`workspace-dot ${index === 0 ? 'active' : ''}`}
                    />
                ))}
            </div>

            {/* Zona derecha */}
            <div className="flex items-center justify-end gap-5">
                <Wifi size={20} />
                <Volume2 size={20} />
                <Clock />
            </div>

        </header>
    )
}