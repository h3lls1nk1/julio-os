import TopBar from '../topbar/TopBar'
import Dock from '../dock/Dock'
import WindowManager from '../window/WindowManager'

import { useAutoStart } from '../../hooks/useAutoStart'

import './Desktop.css'

export default function Desktop() {
    useAutoStart()

    return (
        <main className="desktop">
            <TopBar />
            <WindowManager />
            <Dock />
        </main>
    )
}