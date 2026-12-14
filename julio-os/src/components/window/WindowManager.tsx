import { useWindowStore } from '../../stores/windowStore'
import Window from './Window'
import './WindowManager.css'

export default function WindowManager() {
    const windows = useWindowStore((state) => state.windows)

    return (
        <div className="window-manager">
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