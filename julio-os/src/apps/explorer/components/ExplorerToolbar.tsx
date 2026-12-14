import {
    ChevronLeft,
    ChevronRight,
    ArrowUp,
    Search,
    LayoutGrid,
    List,
} from 'lucide-react'
import type { ViewMode } from '../types'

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
    viewMode: ViewMode
    onViewChange: (mode: ViewMode) => void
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
    viewMode,
    onViewChange,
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

            <div className="explorer-view-switch">

                <button
                    title="Vista de lista"
                    aria-label="Vista de lista"
                    aria-pressed={viewMode === 'list'}
                    className={viewMode === 'list' ? 'view-active' : ''}
                    onClick={() => onViewChange('list')}
                >
                    <List size={19} />
                </button>

                <button
                    title="Vista de cuadrícula"
                    aria-label="Vista de cuadrícula"
                    aria-pressed={viewMode === 'grid'}
                    className={viewMode === 'grid' ? 'view-active' : ''}
                    onClick={() => onViewChange('grid')}
                >
                    <LayoutGrid size={18} />
                </button>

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