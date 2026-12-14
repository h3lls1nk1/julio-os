import { useState } from 'react'

import {
    FolderOpen,
    ChevronUp,
    ChevronDown,
} from 'lucide-react'

import type { FileSystemNode } from '../../../types/filesystem'

import type {
    ViewMode,
    SortConfig,
    SortField,
} from '../types'

import ExplorerItem from './ExplorerItem'

interface ExplorerContentProps {
    items: FileSystemNode[]
    viewMode: ViewMode
    sortConfig: SortConfig
    onSort: (field: SortField) => void
    onOpen: (item: FileSystemNode) => void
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
}: ExplorerContentProps) {
    const [selectedId, setSelectedId] = useState<string | null>(null)

    if (items.length === 0) {
        return (
            <div className="explorer-empty">
                <FolderOpen size={54} strokeWidth={1.3} />
                <p>Esta carpeta está vacía</p>
            </div>
        )
    }

    return (
        <div
            className="explorer-content"
            onClick={() => setSelectedId(null)}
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
                        onSelect={() => setSelectedId(item.id)}
                        onOpen={() => onOpen(item)}
                    />
                ))}
            </div>
        </div>
    )
}