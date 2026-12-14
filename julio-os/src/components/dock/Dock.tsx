import { applications } from '../../config/applications'
import { useWindowStore } from '../../stores/windowStore'
import DockItem from './DockItem'
import './Dock.css'

export default function Dock() {
    const hasExpandedWindow = useWindowStore((state) =>
        state.windows.some(
            (window) =>
                (window.isMaximized || window.snapped !== null)
                && !window.isMinimized
        )
    )

    return (
        <div
            className={`dock-container ${hasExpandedWindow ? 'dock-autohide' : ''
                }`}
        >
            <nav className="dock" aria-label="Aplicaciones">
                {applications.map((app) => (
                    <DockItem
                        key={app.id}
                        app={app}
                    />
                ))}
            </nav>
        </div>
    )
}