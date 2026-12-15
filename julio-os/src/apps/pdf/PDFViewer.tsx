import { useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import { FileWarning } from 'lucide-react'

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
}: ApplicationProps) {
    const [page, setPage] = useState(1)

    const [totalPages, setTotalPages] = useState(0)

    const [zoom, setZoom] = useState(1)

    const { workspaceRef, size } = useWorkspaceSize()

    if (!file?.url) {
        return (
            <div className="pdf-message">
                <FileWarning size={48} />
                <p>No se ha proporcionado ningún documento.</p>
            </div>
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

            <div
                ref={workspaceRef}
                className="pdf-content"
            >
                <Document
                    file={file.url}

                    onLoadError={(error) => {
                        console.error("Error cargando el PDF:", error)
                    }}

                    onSourceError={(error) => {
                        console.error("Error obteniendo el PDF:", error)
                    }}

                    onLoadSuccess={({ numPages }) => {
                        setTotalPages(numPages)
                    }}

                    loading={
                        <div className="pdf-message">
                            Cargando documento...
                        </div>
                    }

                    error={
                        <div className="pdf-message">
                            <FileWarning size={48} />
                            <p>No se ha podido cargar el documento.</p>
                        </div>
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
                        />
                    )}
                </Document>
            </div>

        </div>
    )
}