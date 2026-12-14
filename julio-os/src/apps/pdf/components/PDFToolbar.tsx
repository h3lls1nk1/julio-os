import {
    ChevronLeft,
    ChevronRight,
    ZoomIn,
    ZoomOut,
    Maximize,
    Download,
    ExternalLink,
} from 'lucide-react'

interface PDFToolbarProps {
    page: number
    totalPages: number
    zoom: number
    url: string
    filename: string

    onPrevious: () => void
    onNext: () => void
    onZoomIn: () => void
    onZoomOut: () => void
    onResetZoom: () => void
}

export default function PDFToolbar({
    page,
    totalPages,
    zoom,
    url,
    filename,
    onPrevious,
    onNext,
    onZoomIn,
    onZoomOut,
    onResetZoom,
}: PDFToolbarProps) {
    return (
        <div className="pdf-toolbar">

            <div className="pdf-toolbar-group">

                <button
                    title="Página anterior"
                    aria-label="Página anterior"
                    onClick={onPrevious}
                    disabled={page <= 1}
                >
                    <ChevronLeft size={19} />
                </button>

                <span className="pdf-page-counter">
                    {page} / {totalPages || '—'}
                </span>

                <button
                    title="Página siguiente"
                    aria-label="Página siguiente"
                    onClick={onNext}
                    disabled={page >= totalPages}
                >
                    <ChevronRight size={19} />
                </button>

            </div>

            <div className="pdf-toolbar-group">

                <button
                    title="Reducir zoom"
                    aria-label="Reducir zoom"
                    onClick={onZoomOut}
                    disabled={zoom <= 0.5}
                >
                    <ZoomOut size={18} />
                </button>

                <span className="pdf-zoom">
                    {Math.round(zoom * 100)}%
                </span>

                <button
                    title="Ampliar zoom"
                    aria-label="Ampliar zoom"
                    onClick={onZoomIn}
                    disabled={zoom >= 2.5}
                >
                    <ZoomIn size={18} />
                </button>

                <button
                    title="Ajustar al ancho"
                    aria-label="Ajustar al ancho"
                    onClick={onResetZoom}
                >
                    <Maximize size={17} />
                </button>

            </div>

            <div className="pdf-toolbar-group">

                <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Abrir en otra pestaña"
                    aria-label="Abrir en otra pestaña"
                >
                    <ExternalLink size={18} />
                </a>

                <a
                    href={url}
                    download={filename}
                    title="Descargar PDF"
                    aria-label="Descargar PDF"
                >
                    <Download size={18} />
                </a>

            </div>

        </div>
    )
}