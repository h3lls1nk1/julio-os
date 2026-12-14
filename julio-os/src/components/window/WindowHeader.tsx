import type { WindowState } from '../../types/window'
import { applications } from '../../config/applications'
import { useWindowStore } from '../../stores/windowStore'
import { useWindowDrag } from '../../hooks/useWindowDrag'
import WindowControls from './WindowControls'

interface WindowHeaderProps {
    windowData: WindowState
}

export default function WindowHeader({
    windowData,
}: WindowHeaderProps) {
    const toggleMaximize = useWindowStore(
        (state) => state.toggleMaximize
    )

    const {
        handlePointerDown,
        handlePointerMove,
        handlePointerUp,
        handleLostPointerCapture,
    } = useWindowDrag(windowData)

    const app = applications.find(
        (application) => application.id === windowData.appId
    )

    const Icon = app?.icon

    return (
        <header
            className="window-header"
            onDoubleClick={() => toggleMaximize(windowData.id)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onLostPointerCapture={handleLostPointerCapture}
        >
            <div className="flex items-center gap-3 min-w-0">
                {Icon && (
                    <Icon size={22} className="shrink-0" />
                )}

                <span className="font-semibold truncate">
                    {windowData.title}
                </span>
            </div>

            <WindowControls
                windowId={windowData.id}
                isMaximized={windowData.isMaximized}
            />
        </header>
    )
}