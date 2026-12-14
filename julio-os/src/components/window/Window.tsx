import { Minus, Square, X } from 'lucide-react'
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

    const app = applications.find(
        (application) => application.id === windowData.appId
    )

    const Icon = app?.icon

    return (
        <section
            className="window"
            aria-label={windowData.title}
            style={{
                left: windowData.position.x,
                top: windowData.position.y,
                width: windowData.size.width,
                height: windowData.size.height,
                zIndex: windowData.zIndex,
            }}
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
    )
}