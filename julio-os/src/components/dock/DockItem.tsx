import type { Application } from '../../config/applications'
import { useWindowStore } from '../../stores/windowStore'

interface DockItemProps {
    app: Application
}

export default function DockItem({ app }: DockItemProps) {
    const Icon = app.icon

    const windows = useWindowStore((state) => state.windows)
    const openWindow = useWindowStore((state) => state.openWindow)
    const restoreWindow = useWindowStore((state) => state.restoreWindow)
    const focusWindow = useWindowStore((state) => state.focusWindow)
    const minimizeWindow = useWindowStore((state) => state.minimizeWindow)
    const activeWindowId = useWindowStore((state) => state.activeWindowId)

    const appWindows = windows
        .filter((window) => window.appId === app.id)
        .sort((a, b) => b.zIndex - a.zIndex)

    const currentWindow = appWindows[0]

    const isOpen = appWindows.length > 0

    const isActive = appWindows.some(
        (window) => window.id === activeWindowId
    )

    const isMinimized = isOpen && appWindows.every(
        (window) => window.isMinimized
    )

    const handleClick = () => {
        if (!currentWindow) {
            openWindow(app)
            return
        }

        if (currentWindow.isMinimized) {
            restoreWindow(currentWindow.id)
            return
        }

        if (isActive) {
            minimizeWindow(currentWindow.id)
            return
        }

        focusWindow(currentWindow.id)
    }

    return (
        <button
            className="dock-item"
            aria-label={app.name}
            onClick={handleClick}
        >
            <Icon size={28} strokeWidth={1.8} />

            <span className="dock-tooltip">
                {app.name}
            </span>

            {isOpen && (
                <span
                    className={`
            dock-indicator
            ${isActive ? 'indicator-active' : ''}
            ${isMinimized ? 'indicator-minimized' : ''}
          `}
                />
            )}
        </button>
    )
}