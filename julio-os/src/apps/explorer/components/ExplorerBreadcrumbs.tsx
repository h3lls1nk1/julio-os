import { ChevronRight, House } from 'lucide-react'

import { HOME_PATH } from '../../../utils/filesystem'

interface ExplorerBreadcrumbsProps {
    currentPath: string
    onNavigate: (path: string) => void
}

export default function ExplorerBreadcrumbs({
    currentPath,
    onNavigate,
}: ExplorerBreadcrumbsProps) {
    const segments = currentPath
        .slice(HOME_PATH.length)
        .split('/')
        .filter(Boolean)

    return (
        <nav
            className="explorer-breadcrumbs"
            aria-label="Ruta actual"
        >
            <button
                className="breadcrumb-item"
                onClick={() => onNavigate(HOME_PATH)}
            >
                <House size={16} />
                julio
            </button>

            {segments.map((segment, index) => {
                const path =
                    HOME_PATH + '/' + segments.slice(0, index + 1).join('/')

                const isCurrent = index === segments.length - 1

                return (
                    <div
                        key={path}
                        className="breadcrumb-segment"
                    >
                        <ChevronRight
                            size={15}
                            className="breadcrumb-separator"
                        />

                        <button
                            className={`breadcrumb-item ${isCurrent ? 'breadcrumb-current' : ''
                                }`}
                            onClick={() => onNavigate(path)}
                            aria-current={isCurrent ? 'page' : undefined}
                        >
                            {segment}
                        </button>
                    </div>
                )
            })}
        </nav>
    )
}