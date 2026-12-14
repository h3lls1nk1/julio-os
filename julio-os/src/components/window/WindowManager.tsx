import { useWindowStore } from '../../stores/windowStore'
import Window from './Window'
import './WindowManager.css'
import SnapPreview from './SnapPreview'
import { useWorkspaceSize } from '../../hooks/useWorkspaceSize'

export default function WindowManager() {
    const windows = useWindowStore((state) => state.windows)
    const hasExpandedWindow = windows.some(
        (window) =>
            (window.isMaximized || window.snapped !== null)
            && !window.isMinimized
    )
    const { workspaceRef, size } = useWorkspaceSize()

    return (
        <div
            ref={workspaceRef}
            className={`window-manager ${hasExpandedWindow ? 'window-manager-expanded' : ''
                }`}
        >
            <SnapPreview />
            
            {windows.map((windowData) => (
                <Window
                    key={windowData.id}
                    windowData={windowData}
                    workspace={size}
                >
                    <div className="p-6">
                        <h2 className="text-2xl font-bold">
                            {windowData.title}
                        </h2>

                        <p className="mt-2">
                            Aplicación en desarrollo.
                        </p>
                    </div>
                </Window>
            ))}
        </div>
    )
}