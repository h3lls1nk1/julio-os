import { Construction } from 'lucide-react'
import type { ApplicationProps } from '../../types/application'

export default function Placeholder({
    title,
}: ApplicationProps) {
    return (
        <div className="flex h-full flex-col items-center justify-center gap-4">
            <Construction size={48} strokeWidth={1.5} />

            <h2 className="text-2xl font-semibold">
                {title}
            </h2>

            <p className="opacity-70">
                Aplicación en desarrollo
            </p>
        </div>
    )
}