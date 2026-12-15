import { useState } from "react";

import {
    Monitor,
    Menu,
    X,
} from "lucide-react";

import { useViewStore } from "../../../stores/viewStore";

import "./SimpleNavbar.css";

const navigationItems = [
    {
        id: "projects",
        label: "Proyectos",
    },
    {
        id: "experience",
        label: "Experiencia",
    },
    {
        id: "technologies",
        label: "Tecnologías",
    },
    {
        id: "security",
        label: "Ciberseguridad",
    },
    {
        id: "contact",
        label: "Contacto",
    },
];

export default function SimpleNavbar() {
    const setView = useViewStore(
        (state) => state.setView,
    );

    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <header
            className="simple-navbar"
            onKeyDown={(event) => {
                if (event.key === "Escape") {
                    closeMenu();
                }
            }}
        >
            <div className="simple-container">
                <div className="simple-navbar-inner">
                    <a
                        href="#home"
                        className="simple-logo"
                        aria-label="Volver al inicio"
                        onClick={closeMenu}
                    >
                        JA
                    </a>

                    <nav
                        id="simple-navigation"
                        className={`simple-navigation ${menuOpen ? "simple-navigation-open" : ""
                            }`}
                        aria-label="Navegación principal"
                    >
                        {navigationItems.map((item) => (
                            <a
                                key={item.id}
                                href={`#${item.id}`}
                                className="simple-nav-link"
                                onClick={closeMenu}
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <div className="simple-navbar-actions">
                        <button
                            type="button"
                            className="simple-desktop-button"
                            onClick={() => setView("desktop")}
                            aria-label="Cambiar al modo escritorio"
                            title="Modo escritorio"
                        >
                            <Monitor size={20} strokeWidth={1.7} />

                            <span>Modo escritorio</span>
                        </button>

                        <button
                            type="button"
                            className="simple-menu-toggle"
                            aria-expanded={menuOpen}
                            aria-controls="simple-navigation"
                            aria-label={
                                menuOpen ? "Cerrar menú" : "Abrir menú"
                            }
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            {menuOpen ? (
                                <X size={25} />
                            ) : (
                                <Menu size={25} />
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}