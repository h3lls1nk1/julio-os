import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import {
    FolderOpen,
    MapPin,
    Copy,
} from 'lucide-react'

interface ExplorerContextMenuProps {
    x: number
    y: number
    path: string
    onOpen: () => void
    onOpenLocation: () => void
    onClose: () => void
}

export default function ExplorerContextMenu({
    x,
    y,
    path,
    onOpen,
    onOpenLocation,
    onClose,
}: ExplorerContextMenuProps) {
    const menuRef = useRef<HTMLDivElement>(null)

    const [copyError, setCopyError] = useState(false)

    useEffect(() => {
        const handleClick = (event: PointerEvent) => {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                onClose()
            }
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose()
        }

        document.addEventListener('pointerdown', handleClick)
        document.addEventListener('keydown', handleKeyDown)
        window.addEventListener('resize', onClose)

        return () => {
            document.removeEventListener('pointerdown', handleClick)
            document.removeEventListener('keydown', handleKeyDown)
            window.removeEventListener('resize', onClose)
        }
    }, [onClose])

    const copyPath = async () => {
        try {
            await navigator.clipboard.writeText(path)
            onClose()
        } catch {
            setCopyError(true)
        }
    }

    return createPortal(
        <div
            ref={menuRef}
            className="explorer-context-menu"
            style={{
                left: Math.max(8, Math.min(x, window.innerWidth - 228)),
                top: Math.max(8, Math.min(y, window.innerHeight - 190)),
            }}
            onClick={(event) => event.stopPropagation()}
            onContextMenu={(event) => event.preventDefault()}
        >

            <button onClick={onOpen}>
                <FolderOpen size={17} />
                Abrir
            </button>

            <button onClick={onOpenLocation}>
                <MapPin size={17} />
                Abrir ubicación
            </button>

            <div className="context-divider" />

            <button onClick={copyPath}>
                <Copy size={17} />
                Copiar ruta
            </button>

            {copyError && (
                <p role="alert" className="px-3 py-1 text-xs">
                    No se pudo copiar la ruta.
                </p>
            )}

        </div>,
        document.querySelector(".desktop") ?? document.body
    )
}