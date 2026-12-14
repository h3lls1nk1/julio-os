import { Minus, Square, Copy, X } from 'lucide-react'
import { Rnd } from 'react-rnd'
import { useRef } from 'react'
import type { ReactNode, PointerEvent } from 'react'
import type { WindowState } from '../../types/window'
import { useWindowStore } from '../../stores/windowStore'
import { applications } from '../../config/applications'
import './Window.css'
import { detectSnapZone } from '../../utils/windowSnap'
import type { WorkspaceSize } from '../../hooks/useWorkspaceSize'
import { getWindowBounds } from '../../utils/windowBounds'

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
    const closeWindow = useWindowStore((state) => state.closeWindow)
    const moveWindow = useWindowStore((state) => state.moveWindow)
    const resizeWindow = useWindowStore((state) => state.resizeWindow)
    const focusWindow = useWindowStore((state) => state.focusWindow)
    const setSnapZone = useWindowStore(
        (state) => state.setSnapZone
    )

    const app = applications.find(
        (application) => application.id === windowData.appId
    )

    const isActive = useWindowStore(
        (state) => state.activeWindowId === windowData.id
    )

    const minimizeWindow = useWindowStore(
        (state) => state.minimizeWindow
    )

    const toggleMaximize = useWindowStore(
        (state) => state.toggleMaximize
    )

    const snapWindow = useWindowStore(
        (state) => state.snapWindow
    )

    const { isMaximized, isMinimized, snapped } = windowData

    const isAdjusted = isMaximized || snapped !== null

    const Icon = app?.icon

    const dragStart = useRef<{
        startX: number
        startY: number
        ratioX: number
        offsetY: number
        dragging: boolean
    } | null>(null)

    const handlePointerDown = (
        event: PointerEvent<HTMLElement>
    ) => {
        if (!isAdjusted || event.button !== 0) return

        if (
            (event.target as HTMLElement).closest('.window-controls')
        ) return

        const rect = event.currentTarget.getBoundingClientRect()

        dragStart.current = {
            startX: event.clientX,
            startY: event.clientY,
            ratioX: (event.clientX - rect.left) / rect.width,
            offsetY: event.clientY - rect.top,
            dragging: false,
        }

        event.currentTarget.setPointerCapture(event.pointerId)
    }

    const handlePointerMove = (
        event: PointerEvent<HTMLElement>
    ) => {
        const drag = dragStart.current

        if (!drag) return

        const deltaX = event.clientX - drag.startX
        const deltaY = event.clientY - drag.startY

        if (!drag.dragging) {
            if (Math.hypot(deltaX, deltaY) < 6) return

            drag.dragging = true

            if (isMaximized) {
                toggleMaximize(windowData.id)
            } else {
                snapWindow(windowData.id, null)
            }
        }

        const workspace = event.currentTarget.closest('.window-manager')

        if (!workspace) return

        const bounds = workspace.getBoundingClientRect()

        const { width, height } = windowData.size

        const x = event.clientX - bounds.left - width * drag.ratioX
        const y = event.clientY - bounds.top - drag.offsetY

        const constrainedX = Math.max(
            0,
            Math.min(x, bounds.width - width)
        )

        const constrainedY = Math.max(
            0,
            Math.min(y, bounds.height - height)
        )

        moveWindow(
            windowData.id,
            constrainedX,
            constrainedY
        )

        updateSnapPreview(event.clientX, event.clientY)
    }

    const handlePointerUp = (
        event: PointerEvent<HTMLElement>
    ) => {
        if (dragStart.current?.dragging && event.type === 'pointerup') {
            applySnap()
        }

        setSnapZone(null)

        dragStart.current = null

        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId)
        }
    }

    const updateSnapPreview = (x: number, y: number) => {
        const workspace = document.querySelector('.window-manager')

        if (!workspace) return

        const bounds = workspace.getBoundingClientRect()

        const zone = detectSnapZone(x, y, bounds)

        setSnapZone(zone)
    }

    const bounds = getWindowBounds(windowData, workspace)

    const getWindowSize = () => {
        if (isMaximized) {
            return {
                width: workspace.width,
                height: workspace.height,
            }
        }

        if (snapped) {
            return {
                width: workspace.width / 2,
                height: workspace.height,
            }
        }

        return bounds.size
    }

    const getWindowPosition = () => {
        if (isMaximized || snapped === 'left') {
            return { x: 0, y: 0 }
        }

        if (snapped === 'right') {
            return {
                x: workspace.width / 2,
                y: 0,
            }
        }

        return bounds.position
    }

    const applySnap = (): boolean => {
        const zone = useWindowStore.getState().snapZone

        if (!zone) return false

        if (zone === 'top') {
            toggleMaximize(windowData.id)
        } else {
            snapWindow(windowData.id, zone)
        }

        return true
    }

    return (
        <Rnd          
            size={getWindowSize()}
            position={getWindowPosition()}

            minWidth={isAdjusted ? 0 : Math.min(350, workspace.width)}
            minHeight={isAdjusted ? 0 : Math.min(200, workspace.height)}

            disableDragging={isAdjusted}
            enableResizing={!isAdjusted}

            bounds="parent"
            dragHandleClassName="window-header"
            cancel=".window-controls"

            style={{
                zIndex: windowData.zIndex,
                visibility: isMinimized ? 'hidden' : 'visible',
            }}

            onDragStop={(_, data) => {
                if (!applySnap()) {
                    moveWindow(windowData.id, data.x, data.y)
                }

                setSnapZone(null)
            }}

            onResizeStart={() => {
                focusWindow(windowData.id)
            }}

            onResizeStop={(_, __, ref, ___, position) => {
                resizeWindow(
                    windowData.id,
                    ref.offsetWidth,
                    ref.offsetHeight,
                    position.x,
                    position.y
                )
            }}

            onDrag={(event) => {
                if ('clientX' in event) {
                    updateSnapPreview(event.clientX, event.clientY)
                }
            }}
        >
            <section
                className={`
                    window
                    ${isActive ? 'window-active' : ''}
                    ${isMaximized ? 'window-maximized' : ''}
                    ${snapped ? 'window-snapped' : ''}
                    `}
                aria-label={windowData.title}
                onPointerDownCapture={() => focusWindow(windowData.id)}
                onFocusCapture={() => focusWindow(windowData.id)}
            >
                <header
                    className="window-header"
                    onDoubleClick={() => toggleMaximize(windowData.id)}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    onLostPointerCapture={() => {
                        dragStart.current = null
                    }}
                >

                    <div className="flex items-center gap-3">
                        {Icon && <Icon size={22} />}

                        <span className="font-semibold">
                            {windowData.title}
                        </span>
                    </div>

                    <div
                        className="window-controls"
                        onDoubleClick={(event) => event.stopPropagation()}
                    >
                        <button
                            aria-label="Minimizar"
                            title="Minimizar"
                            onClick={() => minimizeWindow(windowData.id)}
                        >
                            <Minus size={18} />
                        </button>

                        <button
                            aria-label={isMaximized ? 'Restaurar' : 'Maximizar'}
                            title={isMaximized ? 'Restaurar' : 'Maximizar'}
                            onClick={() => toggleMaximize(windowData.id)}
                        >
                            {isMaximized
                                ? <Copy size={16} />
                                : <Square size={16} />
                            }
                        </button>

                        <button
                            className="window-close"
                            aria-label="Cerrar"
                            title="Cerrar"
                            onClick={() => closeWindow(windowData.id)}
                        >
                            <X size={20} />
                        </button>
                    </div>

                </header>

                <div className="window-content">
                    {children}
                </div>
            </section>
        </Rnd>
    )
}