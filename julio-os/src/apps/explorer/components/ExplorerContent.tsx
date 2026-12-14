import { useState } from 'react'

import {
    FolderOpen,
    ChevronUp,
    ChevronDown,
    SearchX,
} from 'lucide-react'

import type { FileSystemNode } from '../../../types/filesystem'

import type {
    ViewMode,
    SortConfig,
    SortField,
} from '../types'

import { getParentPath } from '../../../utils/filesystem'

import ExplorerItem from './ExplorerItem'
import ExplorerContextMenu from './ExplorerContextMenu'

interface ExplorerContentProps {
    items: FileSystemNode[]
    viewMode: ViewMode
    sortConfig: SortConfig
    onSort: (field: SortField) => void
    onOpen: (item: FileSystemNode) => void
    isSearching: boolean
    getItemPath: (item: FileSystemNode) => string
    onNavigate: (path: string) => void
}

interface ContextMenuState {
    x: number
    y: number
    item: FileSystemNode
}

const columns: {
    field: SortField
    label: string
}[] = [
        { field: 'name', label: 'Nombre' },
        { field: 'type', label: 'Tipo' },
        { field: 'modifiedAt', label: 'Modificación' },
    ]

export default function ExplorerContent({
    items,
    viewMode,
    sortConfig,
    onSort,
    onOpen,
    isSearching,
    getItemPath,
    onNavigate,
}: ExplorerContentProps) {
    const [selectedId, setSelectedId] =
        useState<string | null>(null)

    const [contextMenu, setContextMenu] =
        useState<ContextMenuState | null>(null)

    if (items.length === 0) {
        return (
            <div className="explorer-empty">
                {isSearching
                    ? <SearchX size={54} strokeWidth={1.3} />
                    : <FolderOpen size={54} strokeWidth={1.3} />
                }

                <p>
                    {isSearching
                        ? 'No se encontraron resultados'
                        : 'Esta carpeta está vacía'
                    }
                </p>
            </div>
        )
    }

    return (
        <div
            className="explorer-content"
            onClick={() => setSelectedId(null)}
            onScroll={() => setContextMenu(null)}
        >
            {viewMode === 'list' && (
                <div className="explorer-list-header">

                    {columns.map((column) => (
                        <button
                            key={column.field}
                            className="explorer-sort-button"
                            onClick={(event) => {
                                event.stopPropagation()
                                onSort(column.field)
                            }}
                        >
                            {column.label}

                            {sortConfig.field === column.field && (
                                sortConfig.direction === 'asc'
                                    ? <ChevronUp size={15} />
                                    : <ChevronDown size={15} />
                            )}
                        </button>
                    ))}

                </div>
            )}

            <div
                className={
                    viewMode === 'grid'
                        ? 'explorer-grid'
                        : 'explorer-list'
                }
            >
                {items.map((item) => (
                    <ExplorerItem
                        key={item.id}
                        item={item}
                        viewMode={viewMode}

                        selected={selectedId === item.id}

                        location={
                            isSearching
                                ? getParentPath(getItemPath(item))
                                : undefined
                        }

                        onSelect={() => setSelectedId(item.id)}

                        onOpen={() => onOpen(item)}

                        onContextMenu={(event) => {
                            event.preventDefault()

                            setSelectedId(item.id)

                            setContextMenu({
                                x: event.clientX,
                                y: event.clientY,
                                item,
                            })
                        }}
                    />
                ))}
            </div>

            {contextMenu && (
                <ExplorerContextMenu
                    x={contextMenu.x}
                    y={contextMenu.y}
                    path={getItemPath(contextMenu.item)}

                    onOpen={() => {
                        onOpen(contextMenu.item)
                        setContextMenu(null)
                    }}

                    onOpenLocation={() => {
                        const path = getItemPath(contextMenu.item)

                        onNavigate(getParentPath(path))
                        setContextMenu(null)
                    }}

                    onClose={() => setContextMenu(null)}
                />
            )}

        </div>
    )
}