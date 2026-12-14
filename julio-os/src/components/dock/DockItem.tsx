import type { Application } from '../../config/applications'
import { useWindowStore } from '../../stores/windowStore'

interface DockItemProps {
    app: Application
}

export default function DockItem({ app }: DockItemProps) {
    const Icon = app.icon
    const openWindow = useWindowStore((state) => state.openWindow)

    return (
        <button
            className="dock-item"
            aria-label={app.name}
            onClick={() => openWindow(app)}
        >
            <Icon size={28} strokeWidth={1.8} />

            <span className="dock-tooltip">
                {app.name}
            </span>
        </button>
    )
}