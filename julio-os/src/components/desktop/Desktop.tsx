import TopBar from '../topbar/TopBar'
import Dock from '../dock/Dock'
import './Desktop.css'

export default function Desktop() {
    return (
        <main className="desktop">
            <TopBar />
            <Dock />
        </main>
    )
}