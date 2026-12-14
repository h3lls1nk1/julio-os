import { useState } from 'react'

import type { FileSystemNode } from '../../types/filesystem'

import {
    HOME_PATH,
    getDirectoryByPath,
    getParentPath,
    joinPath,
    listDirectory,
} from '../../utils/filesystem'

import ExplorerToolbar from './components/ExplorerToolbar'
import ExplorerSidebar from './components/ExplorerSidebar'
import ExplorerContent from './components/ExplorerContent'
import ExplorerStatusBar from './components/ExplorerStatusBar'

import './Explorer.css'

export default function Explorer() {
    const [currentPath, setCurrentPath] = useState(HOME_PATH)

    const items = listDirectory(currentPath)

    const navigate = (path: string) => {
        const directory = getDirectoryByPath(path)

        if (!directory) return

        setCurrentPath(path)
    }

    const goUp = () => {
        navigate(getParentPath(currentPath))
    }

    const openItem = (item: FileSystemNode) => {
        if (item.type === 'directory') {
            navigate(joinPath(currentPath, item.name))
            return
        }

        console.log('Abriendo archivo:', item)
    }

    return (
        <div className="explorer">

            <ExplorerToolbar
                currentPath={currentPath}
                onGoUp={goUp}
            />

            <div className="explorer-body">

                <ExplorerSidebar
                    currentPath={currentPath}
                    onNavigate={navigate}
                />

                <ExplorerContent
                    items={items}
                    onOpen={openItem}
                />

            </div>

            <ExplorerStatusBar items={items} />

        </div>
    )
}