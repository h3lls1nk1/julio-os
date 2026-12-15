import { useState } from 'react'

import {
    ChevronLeft,
    ChevronRight,
    Expand,
} from 'lucide-react'

import type { Project } from '../../../types/project'

import { useFileOpener } from '../../../hooks/useFileOpener'

interface ProjectGalleryProps {
    project: Project
}

export default function ProjectGallery({
    project,
}: ProjectGalleryProps) {
    const [currentIndex, setCurrentIndex] = useState(0)

    const { openFile } = useFileOpener()

    const images = project.images

    const currentImage = images[currentIndex]

    if (!currentImage) return null

    const previousImage = () => {
        setCurrentIndex((previous) =>
            previous === 0 ? images.length - 1 : previous - 1
        )
    }

    const nextImage = () => {
        setCurrentIndex((previous) =>
            (previous + 1) % images.length
        )
    }

    const openImage = () => {
        openFile({
            id: `${project.id}-image-${currentImage.id}`,
            name: currentImage.name,
            type: 'file',
            fileType: 'image',
            url: currentImage.url,
        })
    }

    return (
        <div className="project-gallery">

            <div className="gallery-main">

                <button
                    className="gallery-image"
                    onClick={openImage}
                    aria-label="Ampliar captura"
                >
                    <img
                        src={currentImage.url}
                        alt={currentImage.description ?? currentImage.name}
                        draggable={false}
                    />
                </button>

                <button
                    className="gallery-expand"
                    onClick={openImage}
                    title="Ampliar imagen"
                    aria-label="Ampliar imagen"
                >
                    <Expand size={18} />
                </button>

                {images.length > 1 && (
                    <>
                        <button
                            className="gallery-arrow gallery-previous"
                            onClick={previousImage}
                            aria-label="Imagen anterior"
                        >
                            <ChevronLeft size={22} />
                        </button>

                        <button
                            className="gallery-arrow gallery-next"
                            onClick={nextImage}
                            aria-label="Imagen siguiente"
                        >
                            <ChevronRight size={22} />
                        </button>

                        <span className="gallery-counter">
                            {currentIndex + 1} / {images.length}
                        </span>
                    </>
                )}

            </div>

            {images.length > 1 && (
                <div className="gallery-thumbnails">

                    {images.map((image, index) => (
                        <button
                            key={image.id}

                            className={`gallery-thumbnail ${index === currentIndex ? 'thumbnail-active' : ''
                                }`}

                            onClick={() => setCurrentIndex(index)}

                            aria-label={`Mostrar captura ${index + 1}`}
                            aria-pressed={index === currentIndex}
                        >
                            <img
                                src={image.url}
                                alt={image.name}
                                loading="lazy"
                            />
                        </button>
                    ))}

                </div>
            )}

        </div>
    )
}