import { applications } from '../../config/applications'
import { useWindowStore } from '../../stores/windowStore'
import DockItem from './DockItem'
import './Dock.css'
import { useDockAutoHide } from '../../hooks/useDockAutoHide'

export default function Dock() {
    const hideDock = useDockAutoHide()

    const windows = useWindowStore((state) => state.windows)

    const visibleApplications = applications.filter((app) =>
        app.showInDock ||
        windows.some((window) => window.appId === app.id)
    )

    return (
        <div
            className={`dock-container ${hideDock ? 'dock-autohide' : ''
                }`}
        >
            <nav className="dock" aria-label="Aplicaciones">
                {visibleApplications.map((app) => (
                    <DockItem
                        key={app.id}
                        app={app}
                    />
                ))}
            </nav>
        </div>
    )
}