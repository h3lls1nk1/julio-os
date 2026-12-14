import { useState } from 'react'
import { ImageOff } from 'lucide-react'

import type { ApplicationProps } from '../../types/application'

import { useWorkspaceSize } from '../../hooks/useWorkspaceSize'

import ImageToolbar from './components/ImageToolbar'

import './ImageViewer.css'

interface ImageDimensions {
    width: number
    height: number
}

export default function ImageViewer({
    file,
}: ApplicationProps) {
    const [dimensions, setDimensions] = useState<ImageDimensions>({
        width: 0,
        height: 0,
    })

    const [manualZoom, setManualZoom] = useState<number | null>(null)
    const [rotation, setRotation] = useState(0)
    const [error, setError] = useState(false)

    const { workspaceRef, size } = useWorkspaceSize()

    if (!file?.url || error) {
        return (
            <div className="image-error">
                <ImageOff size={48} strokeWidth={1.5} />
                <p>No se ha podido cargar la imagen.</p>
            </div>
        )
    }

    const isRotated = rotation % 180 !== 0

    const imageWidth = isRotated
        ? dimensions.height
        : dimensions.width

    const imageHeight = isRotated
        ? dimensions.width
        : dimensions.height

    const fitZoom =
        imageWidth > 0 && imageHeight > 0
            ? Math.min(
                Math.max(1, size.width - 40) / imageWidth,
                Math.max(1, size.height - 40) / imageHeight,
                1
            )
            : 1

    const zoom = manualZoom ?? fitZoom

    const zoomIn = () => {
        setManualZoom(Math.min(4, Math.max(0.25, zoom + 0.25)))
    }

    const zoomOut = () => {
        setManualZoom(Math.max(0.25, zoom - 0.25))
    }

    const fitImage = () => {
        setManualZoom(null)
    }

    const originalSize = () => {
        setManualZoom(1)
    }

    const rotateImage = () => {
        setRotation((previous) => (previous + 90) % 360)
    }

    const format = file.name.split('.').pop()?.toUpperCase()

    return (
        <div className="image-viewer">

            <ImageToolbar
                zoom={zoom}
                url={file.url}
                filename={file.name}
                onZoomIn={zoomIn}
                onZoomOut={zoomOut}
                onFit={fitImage}
                onOriginalSize={originalSize}
                onRotate={rotateImage}
            />

            <div
                ref={workspaceRef}
                className="image-viewport"
            >
                <div className="image-stage">

                    <div
                        className="image-wrapper"
                        style={{
                            width: imageWidth * zoom,
                            height: imageHeight * zoom,
                        }}
                    >
                        <img
                            src={file.url}
                            alt={file.name}
                            draggable={false}

                            onLoad={(event) => {
                                setDimensions({
                                    width: event.currentTarget.naturalWidth,
                                    height: event.currentTarget.naturalHeight,
                                })
                            }}

                            onError={() => setError(true)}

                            onDoubleClick={() => {
                                if (manualZoom === null) {
                                    originalSize()
                                } else {
                                    fitImage()
                                }
                            }}

                            style={{
                                width: dimensions.width * zoom,
                                height: dimensions.height * zoom,

                                transform: `
                  translate(-50%, -50%)
                  rotate(${rotation}deg)
                `,
                            }}
                        />
                    </div>

                </div>
            </div>

            <footer className="image-statusbar">

                <span>
                    {dimensions.width} × {dimensions.height} px
                </span>

                <span>{format}</span>

                <span>
                    {Math.round(zoom * 100)}%
                </span>

            </footer>

        </div>
    )
}