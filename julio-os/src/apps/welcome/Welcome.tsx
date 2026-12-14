import {
    CodeXml,
    Mail,
    ExternalLink,
    MapPin,
    GitBranch,
    BriefcaseBusiness,
    FileText,
} from 'lucide-react'

import { useFileOpener } from '../../hooks/useFileOpener'

import { profile } from '../../data/profile'
import { useAppLauncher } from '../../hooks/useAppLauncher'

import './Welcome.css'

export default function Welcome() {
    const { launchApp } = useAppLauncher()
    const { openFile } = useFileOpener()

    return (
        <div className="welcome">

            <div className="welcome-intro">

                {profile.availableForWork && (
                    <div className="welcome-status">
                        <span className="status-dot" />
                        Disponible para trabajar
                    </div>
                )}

                <h1>{profile.fullName}</h1>

                <h2>{profile.role}</h2>

                <p className="welcome-description">
                    {profile.description}
                </p>

            </div>

            <div className="welcome-actions">

                <button
                    type="button"
                    className="welcome-button welcome-primary"
                    onClick={() => launchApp('projects')}
                >
                    <CodeXml size={21} />
                    Ver proyectos
                </button>

                <button
                    type="button"
                    className="welcome-button welcome-secondary"
                    onClick={() => openFile({
                        id: 'cv',
                        name: 'Curriculum.pdf',
                        type: 'file',
                        fileType: 'pdf',
                        url: profile.cv,
                    })}
                >
                    <FileText size={20} />
                    Ver CV
                </button>

                <button
                    type="button"
                    className="welcome-button welcome-secondary"
                    onClick={() => launchApp('contact')}
                >
                    <Mail size={20} />
                    Contacto
                </button>

            </div>

            <div className="welcome-footer">

                <div className="welcome-location">
                    <MapPin size={16} />
                    {profile.location}
                </div>

                <div className="welcome-socials">

                    {profile.github && (
                        <a
                            href={profile.github}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <GitBranch size={16} />
                            GitHub
                            <ExternalLink size={13} />
                        </a>
                    )}

                    {profile.linkedin && (
                        <a
                            href={profile.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <BriefcaseBusiness size={16} />
                            LinkedIn
                            <ExternalLink size={13} />
                        </a>
                    )}

                </div>

            </div>

        </div>
    )
}