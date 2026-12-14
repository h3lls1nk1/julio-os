import { applications } from '../../config/applications'
import DockItem from './DockItem'
import './Dock.css'

export default function Dock() {
    return (
        <nav className="dock" aria-label="Aplicaciones">
            {applications.map((app) => (
                <DockItem
                    key={app.id}
                    app={app}
                />
            ))}
        </nav>
    )
}