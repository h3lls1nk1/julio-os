import type { Application } from '../../config/applications'

interface DockItemProps {
    app: Application
}

export default function DockItem({ app }: DockItemProps) {
    const Icon = app.icon

    return (
        <button
            className="dock-item"
            aria-label={app.name}
            onClick={() => console.log(`Abriendo ${app.name}`)}
        >
            <Icon size={28} strokeWidth={1.8} />

            <span className="dock-tooltip">
                {app.name}
            </span>
        </button>
    )
}