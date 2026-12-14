import type { FileSystemNode } from '../../../types/filesystem'
import type { ViewMode } from '../types'

import {
    getFileIcon,
    getFileType,
} from '../../../utils/fileDisplay'

interface ExplorerItemProps {
    item: FileSystemNode
    viewMode: ViewMode
    selected: boolean
    onSelect: () => void
    onOpen: () => void
}

export default function ExplorerItem({
    item,
    viewMode,
    selected,
    onSelect,
    onOpen,
}: ExplorerItemProps) {
    const Icon = getFileIcon(item)

    const isGrid = viewMode === 'grid'

    return (
        <button
            type="button"
            className={`
        ${isGrid ? 'explorer-grid-item' : 'explorer-row'}
        ${selected ? 'explorer-selected' : ''}
      `}
            aria-pressed={selected}
            title={item.name}

            onClick={(event) => {
                event.stopPropagation()
                onSelect()
            }}

            onDoubleClick={onOpen}

            onKeyDown={(event) => {
                if (event.key === 'Enter') {
                    event.preventDefault()
                    onOpen()
                }
            }}
        >
            <div className="explorer-item-name">

                <Icon
                    size={isGrid ? 48 : 26}
                    strokeWidth={1.5}
                    className={
                        item.type === 'directory'
                            ? 'folder-icon'
                            : 'file-icon'
                    }
                />

                <span className={isGrid ? 'grid-item-label' : 'truncate'}>
                    {item.name}
                </span>

            </div>

            {!isGrid && (
                <>
                    <span className="explorer-item-type">
                        {getFileType(item)}
                    </span>

                    <span className="explorer-item-date">
                        {item.modifiedAt ?? '—'}
                    </span>
                </>
            )}

        </button>
    )
}