import type { FileSystemNode } from '../../../types/filesystem'

interface ExplorerStatusBarProps {
    items: FileSystemNode[]
}

export default function ExplorerStatusBar({
    items,
}: ExplorerStatusBarProps) {
    const directories = items.filter(
        (item) => item.type === 'directory'
    ).length

    const files = items.length - directories

    return (
        <footer className="explorer-statusbar">

            <span>
                {items.length} {items.length === 1 ? 'elemento' : 'elementos'}
            </span>

            <span>
                {directories} {directories === 1 ? 'carpeta' : 'carpetas'}
                {' · '}
                {files} {files === 1 ? 'archivo' : 'archivos'}
            </span>

        </footer>
    )
}