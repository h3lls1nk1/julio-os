import { applications } from '../../config/applications'
import { useWindowStore } from '../../stores/windowStore'
import DockItem from './DockItem'
import './Dock.css'
import { selectHasExpandedWindow } from '../../stores/windowSelectors'

export default function Dock() {
    const hasExpandedWindow = useWindowStore(
        selectHasExpandedWindow
    )

    return (
        <div
            className={`dock-container ${hasExpandedWindow ? 'dock-autohide' : ''
                }`}
        >
            <nav className="dock" aria-label="Aplicaciones">
                {applications
                    .filter((app) => app.showInDock)
                    .map((app) => (
                        <DockItem
                            key={app.id}
                            app={app}
                        />
                    ))}
            </nav>
        </div>
    )
}