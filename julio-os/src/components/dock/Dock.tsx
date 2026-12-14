import { applications } from '../../config/applications'
import { useWindowStore } from '../../stores/windowStore'
import DockItem from './DockItem'
import './Dock.css'
import { selectHasExpandedWindow } from '../../stores/windowSelectors'

export default function Dock() {
    const hasExpandedWindow = useWindowStore(
        selectHasExpandedWindow
    )

    const windows = useWindowStore((state) => state.windows)

    const visibleApplications = applications.filter((app) =>
        app.showInDock ||
        windows.some((window) => window.appId === app.id)
    )

    return (
        <div
            className={`dock-container ${hasExpandedWindow ? 'dock-autohide' : ''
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