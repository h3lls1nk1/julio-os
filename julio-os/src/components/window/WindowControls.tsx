import { Minus, Square, Copy, X } from 'lucide-react'
import { useWindowStore } from '../../stores/windowStore'

interface WindowControlsProps {
    windowId: string
    isMaximized: boolean
}

export default function WindowControls({
    windowId,
    isMaximized,
}: WindowControlsProps) {
    const closeWindow = useWindowStore((state) => state.closeWindow)
    const minimizeWindow = useWindowStore((state) => state.minimizeWindow)
    const toggleMaximize = useWindowStore((state) => state.toggleMaximize)

    const maximizeLabel = isMaximized ? 'Restaurar' : 'Maximizar'

    return (
        <div
            className="window-controls"
            onDoubleClick={(event) => event.stopPropagation()}
        >
            <button
                type="button"
                aria-label="Minimizar"
                title="Minimizar"
                onClick={() => minimizeWindow(windowId)}
            >
                <Minus size={18} />
            </button>

            <button
                type="button"
                aria-label={maximizeLabel}
                title={maximizeLabel}
                onClick={() => toggleMaximize(windowId)}
            >
                {isMaximized
                    ? <Copy size={16} />
                    : <Square size={16} />
                }
            </button>

            <button
                type="button"
                className="window-close"
                aria-label="Cerrar"
                title="Cerrar"
                onClick={() => closeWindow(windowId)}
            >
                <X size={20} />
            </button>
        </div>
    )
}