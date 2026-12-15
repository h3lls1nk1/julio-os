import { useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import { FileWarning } from 'lucide-react'

import ErrorState from '../../components/ui/error/ErrorState'

import { useWindowStore } from '../../stores/windowStore'

import type { ApplicationProps } from '../../types/application'

import { useWorkspaceSize } from '../../hooks/useWorkspaceSize'

import PDFToolbar from './components/PDFToolbar'

import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

import './PDFViewer.css'

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
).toString()

export default function PDFViewer({
    file,
    windowId,
}: ApplicationProps) {
    const [page, setPage] = useState(1)

    const [totalPages, setTotalPages] = useState(0)

    const [zoom, setZoom] = useState(1)

    const [retryCount, setRetryCount] = useState(0)

    const [loadFailed, setLoadFailed] = useState(false)

    const closeWindow = useWindowStore(
        (state) => state.closeWindow
    )

    const retryDocument = () => {
        setPage(1)
        setTotalPages(0)
        setLoadFailed(false)
        setRetryCount((previous) => previous + 1)
    }

    const closeViewer = () => {
        closeWindow(windowId)
    }

    const { workspaceRef, size } = useWorkspaceSize()

    if (!file?.url) {
        return (
            <ErrorState
                icon={FileWarning}
                title="Documento no disponible"
                description="No se ha encontrado una ruta válida para este documento."
                onClose={closeViewer}
            />
        )
    }

    const previousPage = () => {
        setPage((previous) => Math.max(1, previous - 1))
    }

    const nextPage = () => {
        setPage((previous) => Math.min(totalPages, previous + 1))
    }

    const zoomIn = () => {
        setZoom((previous) =>
            Math.min(2.5, Number((previous + 0.1).toFixed(1)))
        )
    }

    const zoomOut = () => {
        setZoom((previous) =>
            Math.max(0.5, Number((previous - 0.1).toFixed(1)))
        )
    }

    const resetZoom = () => {
        setZoom(1)
    }

    const pageWidth = Math.max(1, size.width - 48)

    return (
        <div className="pdf-viewer">

            {!loadFailed && (
                <PDFToolbar
                    page={page}
                    totalPages={totalPages}
                    zoom={zoom}
                    url={file.url}
                    filename={file.name}
                    onPrevious={previousPage}
                    onNext={nextPage}
                    onZoomIn={zoomIn}
                    onZoomOut={zoomOut}
                    onResetZoom={resetZoom}
                />
            )}

            <div
                ref={workspaceRef}
                className="pdf-content"
            >
                <Document
                    key={retryCount}
                    file={file.url}

                    onLoadError={(error) => {
                        console.error(
                            '[JulioOS] Error cargando PDF:',
                            error
                        )

                        setLoadFailed(true)
                    }}

                    onSourceError={(error) => {
                        console.error(
                            '[JulioOS] Error obteniendo PDF:',
                            error
                        )

                        setLoadFailed(true)
                    }}

                    onLoadSuccess={({ numPages }) => {
                        setTotalPages(numPages)
                        setLoadFailed(false)
                    }}

                    loading={
                        <div className="pdf-message">
                            Cargando documento...
                        </div>
                    }

                    error={
                        <ErrorState
                            icon={FileWarning}
                            title="No se pudo abrir el documento"
                            description="Comprueba que el archivo existe y que tiene un formato PDF válido."
                            onRetry={retryDocument}
                            onClose={closeViewer}
                        />
                    }
                >
                    {size.width > 0 && (
                        <Page
                            pageNumber={page}
                            width={pageWidth}
                            scale={zoom}
                            renderTextLayer={true}
                            renderAnnotationLayer={true}

                            loading={
                                <div className="pdf-message">
                                    Cargando página...
                                </div>
                            }

                            error={
                                <ErrorState
                                    icon={FileWarning}
                                    title="Error al mostrar la página"
                                    description="No se ha podido representar esta página del documento."
                                    onRetry={retryDocument}
                                    onClose={closeViewer}
                                />
                            }
                        />
                    )}
                </Document>
            </div>

        </div>
    )
}