import type { FileSystemNode } from '../../../types/filesystem'
import type { ViewMode } from '../types'
import type { MouseEvent } from 'react'

import {
    fileIcons,
    getFileType,
} from '../../../utils/fileDisplay'

interface ExplorerItemProps {
    item: FileSystemNode
    viewMode: ViewMode
    selected: boolean
    onSelect: () => void
    onOpen: () => void
    onContextMenu: (event: MouseEvent<HTMLButtonElement>) => void
    location?: string
}

export default function ExplorerItem({
    item,
    viewMode,
    selected,
    onSelect,
    onOpen,
    onContextMenu,
    location,
}: ExplorerItemProps) {
    const Icon = fileIcons[
        item.type === 'directory' ? 'directory' : item.fileType
    ]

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

            onContextMenu={onContextMenu}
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

                <div className="min-w-0">

                    <span
                        className={
                            isGrid
                                ? 'grid-item-label'
                                : 'block truncate'
                        }
                    >
                        {item.name}
                    </span>

                    {location && (
                        <span
                            className="explorer-result-location"
                            title={location}
                        >
                            {location}
                        </span>
                    )}

                </div>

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