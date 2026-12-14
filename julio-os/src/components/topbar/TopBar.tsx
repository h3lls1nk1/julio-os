import { Monitor, ChevronDown, Wifi, Volume2 } from 'lucide-react'
import Clock from './Clock'
import './TopBar.css'

export default function TopBar() {
    return (
        <header className="topbar">

            {/* Zona izquierda */}
            <div className="flex items-center gap-5">
                <div className="flex items-center gap-2 font-bold text-xl">
                    <span>🐧</span>
                    <span>JulioOS</span>
                </div>

                <div className="topbar-divider" />

                <button className="flex items-center gap-2">
                    <Monitor size={20} />
                    <span>Vista sencilla</span>
                    <ChevronDown size={16} />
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