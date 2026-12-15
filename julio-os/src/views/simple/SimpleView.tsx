import { Monitor } from "lucide-react";

import { useViewStore } from "../../stores/viewStore";

import { profile } from "../../data/profile";

import "./SimpleView.css";

export default function SimpleView() {
    const setView = useViewStore(
        (state) => state.setView,
    );

    return (
        <div className="simple-view">
            <div className="simple-container">
                <header className="simple-preview-header">
                    <span className="simple-preview-logo">
                        JA
                    </span>

                    <button
                        type="button"
                        className="simple-desktop-button"
                        onClick={() => setView("desktop")}
                    >
                        <Monitor size={20} />

                        Modo escritorio
                    </button>
                </header>

                <main className="simple-preview-content">
                    <h1>{profile.fullName}</h1>

                    <h2>{profile.role}</h2>

                    <p>{profile.description}</p>
                </main>
            </div>
        </div>
    );
}