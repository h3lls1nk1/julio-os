import {
    ZoomIn,
    ZoomOut,
    Maximize,
    RotateCw,
    Download,
    ExternalLink,
    Scan,
} from 'lucide-react'

interface ImageToolbarProps {
    zoom: number
    url: string
    filename: string

    onZoomIn: () => void
    onZoomOut: () => void
    onFit: () => void
    onOriginalSize: () => void
    onRotate: () => void
}

export default function ImageToolbar({
    zoom,
    url,
    filename,
    onZoomIn,
    onZoomOut,
    onFit,
    onOriginalSize,
    onRotate,
}: ImageToolbarProps) {
    return (
        <div className="image-toolbar">

            <div className="image-toolbar-group">

                <button
                    title="Reducir zoom"
                    aria-label="Reducir zoom"
                    disabled={zoom <= 0.25}
                    onClick={onZoomOut}
                >
                    <ZoomOut size={18} />
                </button>

                <span className="image-zoom">
                    {Math.round(zoom * 100)}%
                </span>

                <button
                    title="Ampliar zoom"
                    aria-label="Ampliar zoom"
                    disabled={zoom >= 4}
                    onClick={onZoomIn}
                >
                    <ZoomIn size={18} />
                </button>

            </div>

            <div className="image-toolbar-group">

                <button
                    title="Ajustar a la ventana"
                    aria-label="Ajustar a la ventana"
                    onClick={onFit}
                >
                    <Maximize size={18} />
                </button>

                <button
                    title="Tamaño original"
                    aria-label="Tamaño original"
                    onClick={onOriginalSize}
                >
                    <Scan size={18} />
                </button>

                <button
                    title="Rotar imagen"
                    aria-label="Rotar imagen"
                    onClick={onRotate}
                >
                    <RotateCw size={18} />
                </button>

            </div>

            <div className="image-toolbar-group">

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
                    title="Descargar imagen"
                    aria-label="Descargar imagen"
                >
                    <Download size={18} />
                </a>

            </div>

        </div>
    )
}