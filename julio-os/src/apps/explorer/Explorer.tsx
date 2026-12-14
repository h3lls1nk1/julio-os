import type { FileSystemNode } from '../../types/filesystem'

import {
    joinPath,
    listDirectory,
} from '../../utils/filesystem'

import { useExplorerNavigation } from './hooks/useExplorerNavigation'
import { useExplorerView } from './hooks/useExplorerView'

import ExplorerToolbar from './components/ExplorerToolbar'
import ExplorerSidebar from './components/ExplorerSidebar'
import ExplorerContent from './components/ExplorerContent'
import ExplorerStatusBar from './components/ExplorerStatusBar'


import './Explorer.css'

export default function Explorer() {
    const {
        currentPath,
        navigate,
        goBack,
        goForward,
        goUp,
        canGoBack,
        canGoForward,
        canGoUp,
    } = useExplorerNavigation()

    const items = listDirectory(currentPath)

    const {
        viewMode,
        setViewMode,
        sortConfig,
        changeSort,
        sortedItems,
    } = useExplorerView(items)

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
                onNavigate={navigate}
                onGoBack={goBack}
                onGoForward={goForward}
                onGoUp={goUp}
                canGoBack={canGoBack}
                canGoForward={canGoForward}
                canGoUp={canGoUp}
                viewMode={viewMode}
                onViewChange={setViewMode}
            />

            <div className="explorer-body">

                <ExplorerSidebar
                    currentPath={currentPath}
                    onNavigate={navigate}
                />

                <ExplorerContent
                    key={currentPath}
                    items={sortedItems}
                    viewMode={viewMode}
                    sortConfig={sortConfig}
                    onSort={changeSort}
                    onOpen={openItem}
                />

            </div>

            <ExplorerStatusBar items={items} />

        </div>
    )
}