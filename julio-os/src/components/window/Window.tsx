import { Minus, Square, Copy, X } from 'lucide-react'
import { Rnd } from 'react-rnd'
import type { ReactNode } from 'react'
import type { WindowState } from '../../types/window'
import { useWindowStore } from '../../stores/windowStore'
import { applications } from '../../config/applications'
import './Window.css'

interface WindowProps {
    windowData: WindowState
    children?: ReactNode
}

export default function Window({ windowData, children }: WindowProps) {
    const closeWindow = useWindowStore((state) => state.closeWindow)
    const moveWindow = useWindowStore((state) => state.moveWindow)
    const resizeWindow = useWindowStore((state) => state.resizeWindow)
    const focusWindow = useWindowStore((state) => state.focusWindow)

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

    const { isMaximized, isMinimized } = windowData

    const Icon = app?.icon

    return (
        <Rnd
            size={
                isMaximized
                    ? { width: '100%', height: '100%' }
                    : windowData.size
            }

            position={
                isMaximized
                    ? { x: 0, y: 0 }
                    : windowData.position
            }

            minWidth={isMaximized ? 0 : 350}
            minHeight={isMaximized ? 0 : 200}

            disableDragging={isMaximized}
            enableResizing={!isMaximized}

            bounds="parent"
            dragHandleClassName="window-header"
            cancel=".window-controls"

            style={{
                zIndex: windowData.zIndex,
                visibility: isMinimized ? 'hidden' : 'visible',
            }}

            onDragStop={(_, data) => {
                moveWindow(windowData.id, data.x, data.y)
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
        >
            <section
                className={`
                window
                ${isActive ? 'window-active' : ''}
                ${isMaximized ? 'window-maximized' : ''}
                `}
                aria-label={windowData.title}
                onPointerDownCapture={() => focusWindow(windowData.id)}
                onFocusCapture={() => focusWindow(windowData.id)}
            >
                <header
                    className="window-header"
                    onDoubleClick={() => toggleMaximize(windowData.id)}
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