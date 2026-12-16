import {
    House,
    FileText,
    FolderCode,
    Award,
    FlaskConical,
    Images,
} from 'lucide-react'

import { HOME_PATH, getDirectoryByPath } from '../../../utils/filesystem'

interface ExplorerSidebarProps {
    currentPath: string
    onNavigate: (path: string) => void
}

const shortcuts = [
    {
        name: 'Inicio',
        icon: House,
        path: HOME_PATH,
    },
    {
        name: 'Documentos',
        icon: FileText,
        path: `${HOME_PATH}/Documentos`,
    },
    {
        name: 'Proyectos',
        icon: FolderCode,
        path: `${HOME_PATH}/Proyectos`,
    },
    {
        name: 'Certificaciones',
        icon: Award,
        path: `${HOME_PATH}/Certificaciones`,
    },
    {
        name: 'Laboratorio',
        icon: FlaskConical,
        path: `${HOME_PATH}/Laboratorio`,
    },
    {
        name: 'Imágenes',
        icon: Images,
        path: `${HOME_PATH}/Imágenes`,
    },
]

const availableShortcuts = shortcuts.filter(
    (shortcut) => getDirectoryByPath(shortcut.path) !== null
)

export default function ExplorerSidebar({
    currentPath,
    onNavigate,
}: ExplorerSidebarProps) {
    return (
        <aside className="explorer-sidebar">

            <span className="sidebar-title">
                Accesos rápidos
            </span>

            {availableShortcuts.map((shortcut) => {
                const Icon = shortcut.icon

                const isActive =
                    currentPath === shortcut.path ||
                    (
                        shortcut.path !== HOME_PATH &&
                        currentPath.startsWith(`${shortcut.path}/`)
                    )

                return (
                    <button
                        key={shortcut.path}
                        className={`sidebar-item ${isActive ? 'sidebar-active' : ''
                            }`}
                        onClick={() => onNavigate(shortcut.path)}
                    >
                        <Icon size={19} strokeWidth={1.8} />

                        <span>{shortcut.name}</span>
                    </button>
                )
            })}

        </aside>
    )
}
