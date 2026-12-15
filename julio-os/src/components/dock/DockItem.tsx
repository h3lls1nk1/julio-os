import type { Application } from '../../types/application'
import { useWindowStore } from '../../stores/windowStore'
import type { MouseEvent } from 'react'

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

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
        if (event.shiftKey && app.allowMultipleInstances) {
            openWindow(app)
            return
        }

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

    const handleAuxClick = (
        event: MouseEvent<HTMLButtonElement>
    ) => {
        if (event.button !== 1) return

        event.preventDefault()

        if (app.allowMultipleInstances) {
            openWindow(app)
        }
    }

    return (
        <button
            className="dock-item"
            aria-label={app.name}
            onClick={handleClick}
            onAuxClick={handleAuxClick}
            onMouseDown={(event) => {
                if (event.button === 1) {
                    event.preventDefault()
                }
            }}
        >
            <Icon size={28} strokeWidth={1.8} />

            {appWindows.length > 1 && (
                <span className="dock-instance-count">
                    {appWindows.length}
                </span>
            )}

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