import {
    ChevronLeft,
    ChevronRight,
    ArrowUp,
    Search,
} from 'lucide-react'

import ExplorerBreadcrumbs from './ExplorerBreadcrumbs'

interface ExplorerToolbarProps {
    currentPath: string
    onNavigate: (path: string) => void
    onGoBack: () => void
    onGoForward: () => void
    onGoUp: () => void
    canGoBack: boolean
    canGoForward: boolean
    canGoUp: boolean
}

export default function ExplorerToolbar({
    currentPath,
    onNavigate,
    onGoBack,
    onGoForward,
    onGoUp,
    canGoBack,
    canGoForward,
    canGoUp,
}: ExplorerToolbarProps) {
    return (
        <div className="explorer-toolbar">

            <div className="explorer-navigation">

                <button
                    title="Atrás"
                    aria-label="Atrás"
                    disabled={!canGoBack}
                    onClick={onGoBack}
                >
                    <ChevronLeft size={20} />
                </button>

                <button
                    title="Adelante"
                    aria-label="Adelante"
                    disabled={!canGoForward}
                    onClick={onGoForward}
                >
                    <ChevronRight size={20} />
                </button>

                <button
                    title="Subir un nivel"
                    aria-label="Subir un nivel"
                    disabled={!canGoUp}
                    onClick={onGoUp}
                >
                    <ArrowUp size={20} />
                </button>

            </div>

            <div className="explorer-address">

                <ExplorerBreadcrumbs
                    currentPath={currentPath}
                    onNavigate={onNavigate}
                />

            </div>

            <button
                title="Buscar"
                aria-label="Buscar"
                disabled
            >
                <Search size={20} />
            </button>

        </div>
    )
}