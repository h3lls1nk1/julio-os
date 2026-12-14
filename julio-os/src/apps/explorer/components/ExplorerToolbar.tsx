import {
    ChevronLeft,
    ChevronRight,
    ArrowUp,
    Folder,
    Search,
} from 'lucide-react'

import { HOME_PATH } from '../../../utils/filesystem'

interface ExplorerToolbarProps {
    currentPath: string
    onGoUp: () => void
}

export default function ExplorerToolbar({
    currentPath,
    onGoUp,
}: ExplorerToolbarProps) {
    return (
        <div className="explorer-toolbar">

            <div className="explorer-navigation">

                <button title="Atrás" disabled>
                    <ChevronLeft size={20} />
                </button>

                <button title="Adelante" disabled>
                    <ChevronRight size={20} />
                </button>

                <button
                    title="Subir un nivel"
                    onClick={onGoUp}
                    disabled={currentPath === HOME_PATH}
                >
                    <ArrowUp size={20} />
                </button>

            </div>

            <div className="explorer-address">

                <Folder size={18} />

                <span className="truncate">
                    {currentPath}
                </span>

            </div>

            <button title="Buscar" disabled>
                <Search size={20} />
            </button>

        </div>
    )
}