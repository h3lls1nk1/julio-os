import TopBar from '../topbar/TopBar'
import Dock from '../dock/Dock'
import './Desktop.css'
import { useEffect } from 'react'
import { useWindowStore } from '../../stores/windowStore'

export default function Desktop() {
    const windows = useWindowStore((state) => state.windows)

    useEffect(() => {
        console.table(windows)
    }, [windows])
    
    return (
        <main className="desktop">
            <TopBar />
            <Dock />
        </main>
    )
}