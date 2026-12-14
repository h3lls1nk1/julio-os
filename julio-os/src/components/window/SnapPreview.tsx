import { useWindowStore } from '../../stores/windowStore'
import './SnapPreview.css'

export default function SnapPreview() {
    const snapZone = useWindowStore((state) => state.snapZone)

    if (!snapZone) return null

    return (
        <div
            className={`snap-preview snap-${snapZone}`}
            aria-hidden="true"
        />
    )
}