import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import { FileText, Download } from 'lucide-react'

import type { ApplicationProps } from '../../types/application'

import './MarkdownViewer.css'

export default function MarkdownViewer({
    file,
}: ApplicationProps) {
    if (!file) {
        return (
            <div className="markdown-empty">
                <FileText size={54} strokeWidth={1.5} />
                <p>No hay ningún documento abierto</p>
            </div>
        )
    }

    const downloadFile = () => {
        const blob = new Blob(
            [file.content ?? ''],
            { type: 'text/markdown;charset=utf-8' }
        )

        const url = URL.createObjectURL(blob)

        const link = document.createElement('a')

        link.href = url
        link.download = file.name
        link.click()

        setTimeout(() => URL.revokeObjectURL(url), 1000)
    }

    return (
        <div className="markdown-viewer">

            <div className="markdown-toolbar">

                <div className="markdown-file-info">
                    <FileText size={18} />
                    <span>{file.name}</span>
                </div>

                <button
                    type="button"
                    title="Descargar documento"
                    aria-label="Descargar documento"
                    onClick={downloadFile}
                >
                    <Download size={18} />
                </button>

            </div>

            <div className="markdown-scroll">

                <article className="markdown-body">

                    <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                            a: ({ href, children }) => (
                                <a
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {children}
                                </a>
                            ),
                        }}
                    >
                        {file.content ?? ''}
                    </ReactMarkdown>

                </article>

            </div>

        </div>
    )
}