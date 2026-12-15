import { Rnd } from 'react-rnd'
import type { ReactNode } from 'react'

import type { WindowState } from '../../types/window'
import type { WorkspaceSize } from '../../hooks/useWorkspaceSize'

import { useWindowStore } from '../../stores/windowStore'
import { useWindowSnap } from '../../hooks/useWindowSnap'
import { getWindowGeometry } from '../../utils/windowGeometry'

import WindowHeader from './WindowHeader'

import './Window.css'

interface WindowProps {
    windowData: WindowState
    workspace: WorkspaceSize
    children?: ReactNode
}

export default function Window({
    windowData,
    workspace,
    children,
}: WindowProps) {
    const moveWindow = useWindowStore((state) => state.moveWindow)
    const resizeWindow = useWindowStore((state) => state.resizeWindow)
    const focusWindow = useWindowStore((state) => state.focusWindow)

    const isActive = useWindowStore(
        (state) => state.activeWindowId === windowData.id
    )

    const {
        updateSnapPreview,
        clearSnapPreview,
        applySnap,
    } = useWindowSnap(windowData.id)

    const {
        id,
        isMaximized,
        isMinimized,
        snapped,
        zIndex,
    } = windowData

    const isAdjusted = isMaximized || snapped !== null

    const { size, position } = getWindowGeometry(
        windowData,
        workspace
    )

    return (
        <Rnd
            size={size}
            position={position}

            minWidth={isAdjusted ? 0 : Math.min(350, workspace.width)}
            minHeight={isAdjusted ? 0 : Math.min(200, workspace.height)}

            disableDragging={isAdjusted}
            enableResizing={!isAdjusted}

            bounds="parent"
            dragHandleClassName="window-header"
            cancel=".window-controls"

            style={{
                zIndex,
                visibility: isMinimized ? 'hidden' : 'visible',
            }}

            onDrag={(event) => {
                if ('clientX' in event) {
                    updateSnapPreview(event.clientX, event.clientY)
                }
            }}

            onDragStop={(_, data) => {
                if (!applySnap()) {
                    moveWindow(id, data.x, data.y)
                }

                clearSnapPreview()
            }}

            onResizeStart={() => {
                focusWindow(id)
            }}

            onResizeStop={(_, __, ref, ___, newPosition) => {
                resizeWindow(
                    id,
                    ref.offsetWidth,
                    ref.offsetHeight,
                    newPosition.x,
                    newPosition.y
                )
            }}
        >
            <section
                className={`
          window
          ${isActive ? 'window-active' : ''}
          ${isMaximized ? 'window-maximized' : ''}
          ${snapped ? 'window-snapped' : ''}
        `}
                data-app={windowData.appId}
                aria-label={windowData.title}
                onPointerDownCapture={() => focusWindow(id)}
                onFocusCapture={() => focusWindow(id)}
            >
                <WindowHeader windowData={windowData} />

                <div className="window-content">
                    {children}
                </div>
            </section>
        </Rnd>
    )
}