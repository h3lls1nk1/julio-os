import type { FileSystemNode } from '../../types/filesystem'

import {
    joinPath,
    listDirectory,
} from '../../utils/filesystem'

import type { ApplicationProps } from '../../types/application'

import { useExternalNavigation } from './hooks/useExternalNavigation'

import { useExplorerNavigation } from './hooks/useExplorerNavigation'
import { useExplorerView } from './hooks/useExplorerView'
import { useExplorerSearch } from './hooks/useExplorerSearch'
import { useFileOpener } from '../../hooks/useFileOpener'

import ExplorerToolbar from './components/ExplorerToolbar'
import ExplorerSidebar from './components/ExplorerSidebar'
import ExplorerContent from './components/ExplorerContent'
import ExplorerStatusBar from './components/ExplorerStatusBar'

import './Explorer.css'

export default function Explorer({
    windowId,
}: ApplicationProps) {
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

    const {
        query,
        setQuery,
        isSearching,
        hasQuery,
        results,
        openSearch,
        closeSearch,
    } = useExplorerSearch(currentPath)

    const items = hasQuery
        ? results.map((result) => result.node)
        : listDirectory(currentPath)

    const {
        viewMode,
        setViewMode,
        sortConfig,
        changeSort,
        sortedItems,
    } = useExplorerView(items)

    const handleNavigate = (path: string) => {
        closeSearch()
        navigate(path)
    }

    useExternalNavigation(windowId, handleNavigate)

    const getItemPath = (item: FileSystemNode) => {
        if (hasQuery) {
            const result = results.find(
                (result) => result.node.id === item.id
            )

            if (result) return result.path
        }

        return joinPath(currentPath, item.name)
    }

    const { openFile } = useFileOpener()

    const openItem = (item: FileSystemNode) => {
        const path = getItemPath(item)

        if (item.type === 'directory') {
            handleNavigate(path)
            return
        }

        openFile(item)
    }

    return (
        <div className="explorer">

            <ExplorerToolbar
                currentPath={currentPath}
                onNavigate={handleNavigate}

                onGoBack={() => {
                    closeSearch()
                    goBack()
                }}

                onGoForward={() => {
                    closeSearch()
                    goForward()
                }}

                onGoUp={() => {
                    closeSearch()
                    goUp()
                }}

                canGoBack={canGoBack}
                canGoForward={canGoForward}
                canGoUp={canGoUp}

                viewMode={viewMode}
                onViewChange={setViewMode}

                isSearching={isSearching}
                query={query}
                onSearchChange={setQuery}
                onSearchOpen={openSearch}
                onSearchClose={closeSearch}
            />

            <div className="explorer-body">

                <ExplorerSidebar
                    currentPath={currentPath}
                    onNavigate={handleNavigate}
                />

                <ExplorerContent
                    key={currentPath}
                    items={sortedItems}
                    viewMode={viewMode}
                    sortConfig={sortConfig}
                    onSort={changeSort}
                    onOpen={openItem}
                    isSearching={hasQuery}
                    getItemPath={getItemPath}
                    onNavigate={handleNavigate}
                />

            </div>

            <ExplorerStatusBar items={items} />

        </div>
    )
}