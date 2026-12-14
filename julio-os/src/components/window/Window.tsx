import { Minus, Square, X } from 'lucide-react'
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

    const Icon = app?.icon

    return (
        <Rnd
            size={windowData.size}
            position={windowData.position}

            minWidth={350}
            minHeight={200}

            bounds="parent"
            dragHandleClassName="window-header"
            cancel=".window-controls"

            style={{
                zIndex: windowData.zIndex,
            }}

            onDragStop={(_, data) => {
                moveWindow(windowData.id, data.x, data.y)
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

            onResizeStart={() => {
                focusWindow(windowData.id)
            }}
        >
            <section
                className={`window ${isActive ? 'window-active' : ''}`}
                aria-label={windowData.title}
                onPointerDownCapture={() => focusWindow(windowData.id)}
                onFocusCapture={() => focusWindow(windowData.id)}
            >
                <header className="window-header">

                    <div className="flex items-center gap-3">
                        {Icon && <Icon size={22} />}

                        <span className="font-semibold">
                            {windowData.title}
                        </span>
                    </div>

                    <div className="window-controls">
                        <button aria-label="Minimizar" disabled>
                            <Minus size={18} />
                        </button>

                        <button aria-label="Maximizar" disabled>
                            <Square size={16} />
                        </button>

                        <button
                            className="window-close"
                            aria-label="Cerrar"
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