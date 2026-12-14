import { Search, X } from 'lucide-react'

interface ExplorerSearchProps {
    query: string
    onChange: (value: string) => void
    onClose: () => void
}

export default function ExplorerSearch({
    query,
    onChange,
    onClose,
}: ExplorerSearchProps) {
    return (
        <div className="explorer-search">

            <Search size={17} />

            <input
                autoFocus
                type="text"
                value={query}
                placeholder="Buscar archivos y carpetas..."
                aria-label="Buscar archivos y carpetas"
                onChange={(event) => onChange(event.target.value)}
                onKeyDown={(event) => {
                    if (event.key === 'Escape') {
                        onClose()
                    }
                }}
            />

            <button
                type="button"
                title="Cerrar búsqueda"
                aria-label="Cerrar búsqueda"
                onClick={onClose}
            >
                <X size={17} />
            </button>

        </div>
    )
}