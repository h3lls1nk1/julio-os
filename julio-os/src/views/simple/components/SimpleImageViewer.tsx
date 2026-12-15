import { useRef, useState } from "react";

import type { TouchEvent, KeyboardEvent } from "react";

import {
    X,
    ChevronLeft,
    ChevronRight,
    Maximize2,
} from "lucide-react";

import "./SimpleImageViewer.css";

interface GalleryImage {
    id: string;
    name: string;
    url: string;
    description?: string;
}

interface SimpleImageViewerProps {
    images: GalleryImage[];
    title: string;
}

export default function SimpleImageViewer({
    images,
    title,
}: SimpleImageViewerProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    const touchStart = useRef<{
        x: number;
        y: number;
    } | null>(null);

    const [activeIndex, setActiveIndex] = useState(0);

    const [isOpen, setIsOpen] = useState(false);

    const currentImage = images[activeIndex];

    const hasMultipleImages = images.length > 1;

    const openViewer = (index: number) => {
        setActiveIndex(index);
        setIsOpen(true);

        dialogRef.current?.showModal();
    };

    const closeViewer = () => {
        dialogRef.current?.close();
    };

    const nextImage = () => {
        setActiveIndex(
            (previous) => (previous + 1) % images.length,
        );
    };

    const previousImage = () => {
        setActiveIndex(
            (previous) =>
                (previous - 1 + images.length) % images.length,
        );
    };

    const handleKeyDown = (
        event: KeyboardEvent<HTMLDialogElement>,
    ) => {
        if (!hasMultipleImages) return;

        if (event.key === "ArrowRight") {
            event.preventDefault();
            nextImage();
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            previousImage();
        }
    };

    const handleTouchStart = (
        event: TouchEvent<HTMLDivElement>,
    ) => {
        if (event.touches.length !== 1) {
            touchStart.current = null;
            return;
        }

        const touch = event.touches[0];

        touchStart.current = {
            x: touch.clientX,
            y: touch.clientY,
        };
    };

    const handleTouchEnd = (
        event: TouchEvent<HTMLDivElement>,
    ) => {
        const start = touchStart.current;

        touchStart.current = null;

        if (!start || !hasMultipleImages) return;

        const touch = event.changedTouches[0];

        const deltaX = touch.clientX - start.x;
        const deltaY = touch.clientY - start.y;

        if (Math.abs(deltaX) < 50) return;

        if (Math.abs(deltaY) > Math.abs(deltaX)) return;

        if (deltaX < 0) {
            nextImage();
        } else {
            previousImage();
        }
    };

    if (images.length === 0) return null;

    return (
        <>
            {/* Galería de miniaturas */}

            <div className="simple-image-gallery">
                {images.map((image, index) => (
                    <button
                        key={image.id}
                        type="button"
                        className="simple-image-thumbnail"
                        onClick={() => openViewer(index)}
                        aria-label={`Ampliar imagen ${index + 1} de ${title}`}
                        aria-haspopup="dialog"
                    >
                        <img
                            src={image.url}
                            alt={image.description ?? image.name}
                            loading="lazy"
                            draggable={false}
                        />

                        <span className="simple-image-expand">
                            <Maximize2 size={18} />
                        </span>
                    </button>
                ))}
            </div>

            {/* Visor a pantalla completa */}

            <dialog
                ref={dialogRef}
                className="simple-image-viewer"
                aria-label={`Galería de ${title}`}
                onKeyDown={handleKeyDown}
                onClose={() => {
                    setIsOpen(false);
                    touchStart.current = null;
                }}
            >
                <div className="simple-viewer-layout">

                    {/* Cabecera */}

                    <div className="simple-viewer-header">

                        <span className="simple-viewer-title">
                            {title}
                        </span>

                        <button
                            type="button"
                            className="simple-viewer-button"
                            onClick={closeViewer}
                            aria-label="Cerrar visor"
                            title="Cerrar"
                        >
                            <X size={26} />
                        </button>

                    </div>

                    {/* Imagen */}

                    <div
                        className="simple-viewer-content"
                        onTouchStart={handleTouchStart}
                        onTouchEnd={handleTouchEnd}
                        onTouchCancel={() => {
                            touchStart.current = null;
                        }}
                        onClick={(event) => {
                            if (event.target === event.currentTarget) {
                                closeViewer();
                            }
                        }}
                    >
                        {isOpen && currentImage && (
                            <img
                                key={currentImage.id}
                                className="simple-viewer-image"
                                src={currentImage.url}
                                alt={
                                    currentImage.description ??
                                    currentImage.name
                                }
                                draggable={false}
                            />
                        )}
                    </div>

                    {/* Controles */}

                    <div className="simple-viewer-controls">

                        {hasMultipleImages && (
                            <button
                                type="button"
                                className="simple-viewer-button"
                                onClick={previousImage}
                                aria-label="Imagen anterior"
                                title="Anterior"
                            >
                                <ChevronLeft size={28} />
                            </button>
                        )}

                        <span
                            className="simple-viewer-counter"
                            aria-live="polite"
                            aria-atomic="true"
                        >
                            {activeIndex + 1} / {images.length}
                        </span>

                        {hasMultipleImages && (
                            <button
                                type="button"
                                className="simple-viewer-button"
                                onClick={nextImage}
                                aria-label="Imagen siguiente"
                                title="Siguiente"
                            >
                                <ChevronRight size={28} />
                            </button>
                        )}

                    </div>

                </div>
            </dialog>
        </>
    );
}