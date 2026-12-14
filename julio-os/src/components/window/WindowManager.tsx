import { useWindowStore } from '../../stores/windowStore'
import Window from './Window'
import './WindowManager.css'
import SnapPreview from './SnapPreview'

export default function WindowManager() {
    const windows = useWindowStore((state) => state.windows)
    const hasMaximizedWindow = windows.some(
        (window) => window.isMaximized && !window.isMinimized
    )

    return (
        <div
            className={`window-manager ${hasMaximizedWindow ? 'window-manager-expanded' : ''
                }`}
        >
            <SnapPreview />
            
            {windows.map((windowData) => (
                <Window
                    key={windowData.id}
                    windowData={windowData}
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