import { useRef, useState } from "react";

import {
    Monitor,
    Menu,
    X,
    ChevronRight,
} from "lucide-react";

import { useViewStore } from "../../../stores/viewStore";

import DesktopModeDialog from "./DesktopModeDialog";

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

    const dialogRef = useRef<HTMLDialogElement>(null);

    const menuButtonRef = useRef<HTMLButtonElement>(null);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    const openDesktopDialog = () => {
        dialogRef.current?.showModal();
    };

    const enterDesktop = () => {
        dialogRef.current?.close();

        closeMenu();

        setView("desktop");
    };

    return (
        <>
            <header
                className="simple-navbar"
                onKeyDown={(event) => {
                    if (event.key === "Escape" && menuOpen) {
                        closeMenu();
                        menuButtonRef.current?.focus();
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

                        <button
                            ref={menuButtonRef}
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

                            <div className="simple-mobile-desktop">

                                <button
                                    type="button"
                                    onClick={openDesktopDialog}
                                    aria-haspopup="dialog"
                                >
                                    <Monitor
                                        size={20}
                                        strokeWidth={1.7}
                                    />

                                    <span>Modo escritorio</span>

                                    <ChevronRight
                                        size={18}
                                        strokeWidth={1.7}
                                    />
                                </button>

                            </div>

                        </nav>

                        <div className="simple-navbar-actions">

                            <button
                                type="button"
                                className="simple-desktop-button"
                                onClick={enterDesktop}
                                aria-label="Cambiar al modo escritorio"
                                title="Modo escritorio"
                            >
                                <Monitor size={20} strokeWidth={1.7} />

                                <span>Modo escritorio</span>
                            </button>

                        </div>

                    </div>

                </div>
            </header>

            <DesktopModeDialog
                ref={dialogRef}
                onConfirm={enterDesktop}
            />
        </>
    );
}