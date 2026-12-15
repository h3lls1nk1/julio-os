import { HOME_PATH } from '../../../utils/filesystem'

interface TerminalPromptProps {
    path: string
}

export default function TerminalPrompt({
    path,
}: TerminalPromptProps) {
    const displayPath =
        path === HOME_PATH
            ? '~'
            : path.startsWith(`${HOME_PATH}/`)
                ? `~${path.slice(HOME_PATH.length)}`
                : path

    return (
        <span className="terminal-prompt">

            <span className="terminal-user">
                julio@julioOS
            </span>

            <span className="terminal-symbol">:</span>

            <span className="terminal-path">
                {displayPath}
            </span>

            <span className="terminal-symbol">$</span>

        </span>
    )
}