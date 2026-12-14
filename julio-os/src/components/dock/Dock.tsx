import { applications } from '../../config/applications'
import { useWindowStore } from '../../stores/windowStore'
import DockItem from './DockItem'
import './Dock.css'

export default function Dock() {
    const hasMaximizedWindow = useWindowStore((state) =>
        state.windows.some(
            (window) => window.isMaximized && !window.isMinimized
        )
    )

    return (
        <div
            className={`dock-container ${hasMaximizedWindow ? 'dock-autohide' : ''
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