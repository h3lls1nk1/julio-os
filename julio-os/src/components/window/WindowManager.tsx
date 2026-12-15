import { Suspense } from 'react'

import { useWindowStore } from '../../stores/windowStore'
import { selectHasExpandedWindow } from '../../stores/windowSelectors'
import { useWorkspaceSize } from '../../hooks/useWorkspaceSize'
import { applications } from '../../config/applications'

import Window from './Window'
import SnapPreview from './SnapPreview'
import WindowErrorBoundary from './WindowErrorBoundary'

import './WindowManager.css'

export default function WindowManager() {
    const windows = useWindowStore((state) => state.windows)

    const hasExpandedWindow = useWindowStore(
        selectHasExpandedWindow
    )

    const { workspaceRef, size } = useWorkspaceSize()

    return (
        <div
            ref={workspaceRef}
            className={`window-manager ${hasExpandedWindow
                    ? 'window-manager-expanded'
                    : ''
                }`}
        >
            <SnapPreview />

            {windows.map((windowData) => {
                const app = applications.find(
                    (application) =>
                        application.id === windowData.appId
                )

                if (!app) return null

                const AppComponent = app.component

                return (
                    <Window
                        key={windowData.id}
                        windowData={windowData}
                        workspace={size}
                    >
                        <WindowErrorBoundary
                            windowId={windowData.id}
                            isPdf={windowData.appId === 'pdf-viewer'}
                        >
                            <Suspense
                                fallback={
                                    <div className="flex h-full items-center justify-center">
                                        <span className="text-sm opacity-70">
                                            Cargando aplicación...
                                        </span>
                                    </div>
                                }
                            >
                                <AppComponent
                                    windowId={windowData.id}
                                    title={windowData.title}
                                    {...(
                                        windowData.file
                                            ? { file: windowData.file }
                                            : {}
                                    )}
                                />
                            </Suspense>
                        </WindowErrorBoundary>
                    </Window>
                )
            })}
        </div>
    )
}