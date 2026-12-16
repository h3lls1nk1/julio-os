import { Languages as LanguagesIcon } from "lucide-react";

import { languages } from "../../../data/languages";

import "./Languages.css";

export default function Languages() {
    return (
        <section className="profile-languages">

            <h3 className="profile-languages-title">
                <LanguagesIcon
                    size={21}
                    strokeWidth={1.7}
                    aria-hidden="true"
                />
                Idiomas
            </h3>

            <div className="profile-languages-list">

                {languages.map((language) => (
                    <div
                        key={language.id}
                        className="profile-language-item"
                    >
                        <span className="profile-language-name">
                            {language.name}
                        </span>

                        <div className="profile-language-details">

                            <span className="profile-language-level">
                                {language.level}
                            </span>

                            {language.accreditation && (
                                <span className="profile-language-certificate">
                                    {language.accreditation}

                                    {language.issuedAt && (
                                        <time dateTime={language.issuedAt}>
                                            {" · "}
                                            {language.issuedAt.slice(0, 4)}
                                        </time>
                                    )}
                                </span>
                            )}

                        </div>

                    </div>
                ))}

            </div>

        </section>
    );
}