import type { TerminalEntry } from '../types'

interface TerminalOutputProps {
    entry: TerminalEntry
}

export default function TerminalOutput({
    entry,
}: TerminalOutputProps) {
    if (typeof entry.output === 'string') {
        return (
            <pre className={`terminal-output output-${entry.type}`}>
                {entry.output}
            </pre>
        )
    }

    return (
        <pre className="terminal-output">
            {entry.output.map((segment, index) => (
                <span
                    key={index}
                    className={`output-${segment.type ?? 'normal'}`}
                    style={{
                        fontWeight: segment.bold ? 700 : 400,
                    }}
                >
                    {segment.text}
                </span>
            ))}
        </pre>
    )
}