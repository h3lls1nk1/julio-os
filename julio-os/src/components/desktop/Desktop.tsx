import TopBar from '../topbar/TopBar'
import Dock from '../dock/Dock'
import WindowManager from '../window/WindowManager'
import './Desktop.css'

export default function Desktop() {
    return (
        <main className="desktop">
            <TopBar />
            <WindowManager />
            <Dock />
        </main>
    )
}