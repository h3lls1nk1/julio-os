import {
    Folder,
    FileText,
    FileImage,
    File,
    Link,
    FolderOpen,
} from 'lucide-react'

import type { FileSystemNode } from '../../../types/filesystem'

interface ExplorerContentProps {
    items: FileSystemNode[]
    onOpen: (item: FileSystemNode) => void
}

function getFileIcon(item: FileSystemNode) {
    if (item.type === 'directory') return Folder

    switch (item.fileType) {
        case 'markdown':
        case 'text':
            return FileText

        case 'image':
            return FileImage

        case 'link':
            return Link

        default:
            return File
    }
}

function getFileType(item: FileSystemNode) {
    if (item.type === 'directory') return 'Carpeta'

    const types = {
        markdown: 'Markdown',
        pdf: 'Documento PDF',
        image: 'Imagen',
        link: 'Enlace',
        text: 'Texto',
    }

    return types[item.fileType]
}

export default function ExplorerContent({
    items,
    onOpen,
}: ExplorerContentProps) {
    if (items.length === 0) {
        return (
            <div className="explorer-empty">
                <FolderOpen size={54} strokeWidth={1.3} />
                <p>Esta carpeta está vacía</p>
            </div>
        )
    }

    return (
        <div className="explorer-content">

            <div className="explorer-list-header">
                <span>Nombre</span>
                <span>Tipo</span>
                <span>Modificación</span>
            </div>

            {items.map((item) => {
                const Icon = getFileIcon(item)

                return (
                    <button
                        key={item.id}
                        className="explorer-row"
                        onDoubleClick={() => onOpen(item)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') onOpen(item)
                        }}
                    >
                        <div className="explorer-item-name">

                            <Icon
                                size={26}
                                strokeWidth={1.5}
                                className={
                                    item.type === 'directory'
                                        ? 'folder-icon'
                                        : 'file-icon'
                                }
                            />

                            <span className="truncate">
                                {item.name}
                            </span>

                        </div>

                        <span className="explorer-item-type">
                            {getFileType(item)}
                        </span>

                        <span className="explorer-item-date">
                            {item.modifiedAt ?? '—'}
                        </span>

                    </button>
                )
            })}

        </div>
    )
}