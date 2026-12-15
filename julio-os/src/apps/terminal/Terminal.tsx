import { useEffect, useRef } from 'react'

import type { ApplicationProps } from '../../types/application'

import { useWindowStore } from '../../stores/windowStore'

import { useTerminal } from './hooks/useTerminal'

import TerminalPrompt from './components/TerminalPrompt'

import TerminalOutput from './components/TerminalOutput'

import './Terminal.css'

export default function TerminalApp({
    windowId,
}: ApplicationProps) {
    const inputRef = useRef<HTMLInputElement>(null)

    const terminalRef = useRef<HTMLDivElement>(null)

    const isActive = useWindowStore(
        (state) => state.activeWindowId === windowId
    )

    const {
        input,
        setInput,
        entries,
        currentPath,
        showWelcome,
        handleKeyDown,
    } = useTerminal(windowId)

    useEffect(() => {
        if (isActive) {
            inputRef.current?.focus({
                preventScroll: true,
            })
        }
    }, [isActive])

    useEffect(() => {
        const terminal = terminalRef.current

        if (terminal) {
            terminal.scrollTop = terminal.scrollHeight
        }
    }, [entries])

    const focusInput = () => {
        const selection = window.getSelection()?.toString()

        if (!selection) {
            inputRef.current?.focus()
        }
    }

    return (
        <div
            ref={terminalRef}
            className="terminal-app"
            onClick={focusInput}
        >

            {showWelcome && (
                <div className="terminal-welcome">

                    <p>
                        <strong>JulioOS</strong> — Terminal interactiva
                    </p>

                    <p>
                        Bienvenido al portfolio de Julio Aller Acuña.
                    </p>

                    <p>
                        Escribe <span>help</span> para consultar los comandos
                        disponibles.
                    </p>

                    <p>
                        Prueba <span>neofetch</span>, <span>skills</span> o{' '}
                        <span>portfolio</span> para empezar.
                    </p>

                </div>
            )}

            <div role="log" aria-live="polite">

                {entries.map((entry) => (
                    <div
                        key={entry.id}
                        className="terminal-entry"
                    >
                        <div className="terminal-command">

                            <TerminalPrompt path={entry.path} />

                            <span className="terminal-command-text">
                                {entry.command}
                            </span>

                        </div>

                        {entry.output && (
                            <TerminalOutput entry={entry} />
                        )}

                    </div>
                ))}

            </div>

            <div className="terminal-input-line">

                <TerminalPrompt path={currentPath} />

                <input
                    ref={inputRef}
                    type="text"

                    className="terminal-input"

                    value={input}

                    onChange={(event) => setInput(event.target.value)}

                    onKeyDown={handleKeyDown}

                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck={false}

                    aria-label="Introducir comando"
                />

            </div>

        </div>
    )
}